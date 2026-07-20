'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { 
  MessageSquarePlus, 
  Upload, 
  Sparkles, 
  Trash2, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  FileSpreadsheet, 
  RefreshCw, 
  Plus 
} from 'lucide-react';
import { getReviewsByBusiness, saveReview, getActiveBusinessId, getBusinessById } from '@/lib/db';
import { generateAIReviewSuggestion } from '@/lib/ai';
import { ReviewItem, Business } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';

export default function ReviewPoolPage() {
  const { toast } = useToast();
  const [business, setBusiness] = useState<Business | null>(null);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLang, setFilterLang] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // Modal & Add states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewLang, setNewReviewLang] = useState<'English' | 'Hindi' | 'Hinglish'>('English');
  const [loadingBatchAI, setLoadingBatchAI] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadPool = () => {
    const activeId = getActiveBusinessId();
    const biz = getBusinessById(activeId);
    if (biz) setBusiness(biz);
    setReviews(getReviewsByBusiness(activeId));
  };

  useEffect(() => {
    loadPool();
  }, []);

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!business || !newReviewText.trim()) return;

    const item: ReviewItem = {
      review_id: `rev_manual_${Date.now()}`,
      business_id: business.id,
      category: business.category,
      review_text: newReviewText.trim(),
      status: 'available',
      used_count: 0,
      language: newReviewLang
    };

    saveReview(item);
    setNewReviewText('');
    setIsAddModalOpen(false);
    loadPool();
    toast('Custom review added to pool successfully!', 'success');
  };

  const handleBatchAIGenerate = async () => {
    if (!business) return;
    setLoadingBatchAI(true);
    toast('AI batch generator started... Generating 6 diverse review variations!', 'info');

    try {
      const languages: ('English' | 'Hindi' | 'Hinglish')[] = ['English', 'English', 'Hindi', 'Hinglish', 'English', 'Hinglish'];
      for (const lang of languages) {
        const text = await generateAIReviewSuggestion({
          businessName: business.name,
          category: business.category,
          language: lang
        });
        const item: ReviewItem = {
          review_id: `rev_ai_batch_${Math.random().toString(36).substring(2, 9)}`,
          business_id: business.id,
          category: business.category,
          review_text: text,
          status: 'available',
          used_count: 0,
          language: lang
        };
        saveReview(item);
      }
      loadPool();
      toast('Successfully generated and added 6 AI review suggestions to your pool!', 'success');
    } catch {
      toast('Error generating batch AI reviews. Please check connection.', 'error');
    } finally {
      setLoadingBatchAI(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !business) return;

    const fileName = file.name.toLowerCase();
    const reader = new FileReader();

    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
      reader.onload = (event) => {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.SheetNames[0];
        const rows: any[] = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet]);
        parseAndInsertRows(rows);
      };
      reader.readAsArrayBuffer(file);
    } else if (fileName.endsWith('.csv')) {
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          parseAndInsertRows(results.data);
        }
      });
    } else {
      toast('Please upload a valid Excel (.xlsx) or CSV file.', 'error');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const parseAndInsertRows = (rows: any[]) => {
    if (!business) return;
    let count = 0;

    rows.forEach((row) => {
      // Look for review column like 'review', 'review_text', 'text', 'comment'
      const text = row.review_text || row.review || row.Text || row.Review || row.Comment;
      if (text && typeof text === 'string' && text.trim().length > 10) {
        const lang = (row.language || row.Language || 'English') as 'English' | 'Hindi' | 'Hinglish';
        const item: ReviewItem = {
          review_id: `rev_up_${Math.random().toString(36).substring(2, 9)}`,
          business_id: business.id,
          category: business.category,
          review_text: text.trim(),
          status: 'available',
          used_count: 0,
          language: ['English', 'Hindi', 'Hinglish'].includes(lang) ? lang : 'English'
        };
        saveReview(item);
        count++;
      }
    });

    loadPool();
    if (count > 0) {
      toast(`Successfully imported ${count} custom review templates into pool!`, 'success');
    } else {
      toast('No valid review rows found. Please ensure your column header is named "review_text" or "review".', 'error');
    }
  };

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = r.review_text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = filterLang === 'All' || r.language === filterLang;
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    return matchesSearch && matchesLang && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Review Database & Template Pool
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your pre-approved review suggestions. Our duplicate prevention engine serves available templates and marks them used when copied.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            variant="outline"
            size="md"
            onClick={() => fileInputRef.current?.click()}
            icon={<FileSpreadsheet className="w-4 h-4 text-emerald-400" />}
          >
            Upload Excel (.xlsx) / CSV
          </Button>

          <Button
            variant="primary"
            size="md"
            glow
            onClick={handleBatchAIGenerate}
            disabled={loadingBatchAI}
            icon={<Sparkles className={`w-4 h-4 ${loadingBatchAI ? 'animate-spin' : ''}`} />}
          >
            {loadingBatchAI ? 'Generating 6 AI Reviews...' : 'AI Batch Generate (6)'}
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsAddModalOpen(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Manual Review
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <Card className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 py-4 px-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search review templates by keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <span>Language:</span>
          </div>
          <select
            value={filterLang}
            onChange={(e) => setFilterLang(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Languages</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Hinglish">Hinglish</option>
          </select>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 ml-2">
            <span>Status:</span>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="available">Available (Unused)</option>
            <option value="used">Used / Copied</option>
          </select>
        </div>
      </Card>

      {/* Reviews Pool Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-6 font-bold">Review Suggestion Text</th>
                <th className="py-3.5 px-4 font-bold">Language</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold">Times Used</th>
                <th className="py-3.5 px-4 font-bold">Last Served</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No review templates match your criteria. Click &ldquo;AI Batch Generate&rdquo; or &ldquo;Upload Excel&rdquo; to populate your pool!
                  </td>
                </tr>
              ) : (
                filteredReviews.map((r) => (
                  <tr key={r.review_id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="py-4 px-6 max-w-xl">
                      <p className="text-slate-200 leading-relaxed font-normal">{r.review_text}</p>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-300">
                        {r.language}
                      </span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <Badge variant={r.status === 'available' ? 'success' : 'warning'}>
                        {r.status === 'available' ? 'Available' : 'Used'}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap font-mono text-slate-300 font-bold">
                      {r.used_count || 0}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-500">
                      {r.last_used_date ? new Date(r.last_used_date).toLocaleDateString() : 'Never'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Manual Add Review Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Custom Review Suggestion"
      >
        <form onSubmit={handleManualAdd} className="flex flex-col gap-4">
          <Select
            label="Language"
            value={newReviewLang}
            onChange={(e) => setNewReviewLang(e.target.value as any)}
            options={[
              { value: 'English', label: 'English' },
              { value: 'Hindi', label: 'Hindi' },
              { value: 'Hinglish', label: 'Hinglish' },
            ]}
          />

          <div>
            <label className="text-sm font-medium text-slate-300 block mb-1.5">
              Review Template Text
            </label>
            <textarea
              rows={4}
              value={newReviewText}
              onChange={(e) => setNewReviewText(e.target.value)}
              placeholder="E.g., Wonderful showroom with huge variety of festive wear. Highly recommended!"
              required
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" glow>
              Save to Review Pool
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
