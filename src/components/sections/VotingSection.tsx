import { useState } from "react";
import { Vote as VoteIcon, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { votes } from "@/data/mock";
import { toast } from "sonner";

// TODO: connect to backend voting system

export default function VotingSection() {
  const [selectedVotes, setSelectedVotes] = useState<Record<string, string>>({});

  const handleSelect = (voteId: string, option: string) => {
    setSelectedVotes((prev) => ({ ...prev, [voteId]: option }));
  };

  const handleSubmit = (voteId: string) => {
    // TODO: connect to backend voting system
    toast.success("Vote submitted", { description: `You voted: ${selectedVotes[voteId]}` });
  };

  const active = votes.filter((v) => v.status === "active");
  const closed = votes.filter((v) => v.status === "closed");

  return (
    <div className="space-y-6">
      {/* Active Votes */}
      {active.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Active Votes</h3>
          {active.map((vote) => (
            <div key={vote.id} className="bg-muted rounded-xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-sm">{vote.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{vote.description}</div>
                </div>
                <Badge className="shrink-0 bg-primary/10 text-primary border-0">Active</Badge>
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" /> Deadline: {vote.deadline}
              </div>
              <div className="flex flex-wrap gap-2">
                {vote.options.map((opt) => (
                  <Button
                    key={opt}
                    size="sm"
                    variant={selectedVotes[vote.id] === opt ? "default" : "outline"}
                    className={`rounded-lg h-9 ${selectedVotes[vote.id] === opt ? "gradient-primary text-primary-foreground border-0" : ""}`}
                    onClick={() => handleSelect(vote.id, opt)}
                  >
                    {opt}
                  </Button>
                ))}
              </div>
              {selectedVotes[vote.id] && (
                <Button size="sm" className="w-full gradient-primary text-primary-foreground border-0 rounded-lg" onClick={() => handleSubmit(vote.id)}>
                  Submit Vote
                </Button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Past Decisions */}
      {closed.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Past Decisions</h3>
          {closed.map((vote) => (
            <div key={vote.id} className="bg-muted rounded-xl p-4 space-y-2 opacity-80">
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-sm">{vote.title}</div>
                <Badge variant="secondary" className="shrink-0">Closed</Badge>
              </div>
              <div className="text-xs text-muted-foreground">{vote.description}</div>
              {vote.results && (
                <div className="flex gap-3 text-xs pt-1">
                  {Object.entries(vote.results).map(([key, val]) => (
                    <span key={key} className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-primary" /> {key}: {val}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {votes.length === 0 && (
        <div className="text-center py-8 text-muted-foreground text-sm">
          <VoteIcon className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
          No votes available
        </div>
      )}
    </div>
  );
}
