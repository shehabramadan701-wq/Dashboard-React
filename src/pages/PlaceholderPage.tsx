import { useNavigate } from 'react-router-dom';
import { Construction } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';

interface Props {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description }: Props) {
  const navigate = useNavigate();
  return (
    <div className="animate-fadeIn">
      <PageHeader title={title} subtitle={description} />
      <div className="bg-white rounded-xl border border-navy-200/70 shadow-card p-12 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
          <Construction className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-semibold text-navy-900">{title} — Coming Soon</h2>
        <p className="text-sm text-navy-500 mt-2 max-w-sm">
          This module is part of the system architecture and will be built out next. The dashboard and component layer are fully functional.
        </p>
        <Button variant="outline" size="md" className="mt-5" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
