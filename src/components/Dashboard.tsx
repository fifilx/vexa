import { Calendar, AlertTriangle, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export interface Policy {
  id: string;
  name: string;
  provider: string;
  type: string;
  dueDate: Date;
  amount: number;
  status: 'safe' | 'upcoming' | 'urgent';
}

interface PolicyCardProps {
  policy: Policy;
}

const PolicyCard = ({ policy }: PolicyCardProps) => {
  const { toast } = useToast();
  const daysUntilDue = Math.ceil((policy.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  const handlePayNow = () => {
    toast({
      title: "Payment Initiated",
      description: `Processing payment of KES ${policy.amount.toLocaleString()} for ${policy.name}.`,
    });
  };
  
  const statusConfig = {
    safe: {
      icon: CheckCircle,
      bgColor: 'bg-success/10',
      textColor: 'text-success',
      borderColor: 'border-success/20',
      label: 'On Track',
    },
    upcoming: {
      icon: Clock,
      bgColor: 'bg-warning/10',
      textColor: 'text-warning',
      borderColor: 'border-warning/20',
      label: 'Due Soon',
    },
    urgent: {
      icon: AlertTriangle,
      bgColor: 'bg-urgent/10',
      textColor: 'text-urgent',
      borderColor: 'border-urgent/20',
      label: 'Urgent',
    },
  };

  const config = statusConfig[policy.status];
  const StatusIcon = config.icon;

  return (
    <div className={`
      p-6 rounded-2xl bg-card border ${config.borderColor} shadow-md 
      hover:shadow-lg transition-all duration-300 hover:-translate-y-1
    `}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{policy.name}</h3>
          <p className="text-sm text-muted-foreground">{policy.provider}</p>
        </div>
        <div className={`px-3 py-1 rounded-full ${config.bgColor} ${config.textColor} text-xs font-medium flex items-center gap-1`}>
          <StatusIcon className="w-3 h-3" />
          {config.label}
        </div>
      </div>

      <div className="flex items-center gap-2 text-muted-foreground mb-4">
        <span className="text-xs px-2 py-1 bg-secondary rounded-md">{policy.type}</span>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {policy.dueDate.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>
        <span className={`text-sm font-medium ${config.textColor}`}>
          {daysUntilDue > 0 ? `${daysUntilDue} days left` : 'Due today!'}
        </span>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground">Payment Due</p>
          <p className="text-xl font-bold text-foreground">KES {policy.amount.toLocaleString()}</p>
        </div>
        <Button variant={policy.status === 'urgent' ? 'urgent' : 'default'} size="sm" onClick={handlePayNow}>
          Pay Now
        </Button>
      </div>
    </div>
  );
};

export default PolicyCard;
