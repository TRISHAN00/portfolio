import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Download, ExternalLink, Lock } from 'lucide-react';

interface ProtectedDownloadProps {
  purchaseUrl: string;
  isFree: boolean;
  size?: 'default' | 'lg';
}

const ProtectedDownload = ({ purchaseUrl, isFree, size = 'default' }: ProtectedDownloadProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Button
        size={size}
        className="gap-2"
        onClick={() => navigate('/login', { state: { from: window.location.pathname } })}
      >
        <Lock className="h-4 w-4" />
        Login to {isFree ? 'Download' : 'Purchase'}
      </Button>
    );
  }

  return (
    <Button asChild size={size} className="gap-2">
      <a
        href={purchaseUrl}
        target={isFree ? undefined : '_blank'}
        rel={isFree ? undefined : 'noopener noreferrer'}
      >
        {isFree ? (
          <>
            <Download className="h-5 w-5" />
            Download Free
          </>
        ) : (
          <>
            <ExternalLink className="h-5 w-5" />
            Buy Now
          </>
        )}
      </a>
    </Button>
  );
};

export default ProtectedDownload;
