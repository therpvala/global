import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { modules } from "@/lib/modules";
import { usePermissions } from "@/lib/use-permissions";
import { ui, UI_EVENTS } from "@/lib/ui-bus";

export function ModuleNavigator() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { canAccessModule } = usePermissions();
  useEffect(() => {
    const show = () => { setQuery(""); setOpen(true); };
    const off = ui.on(UI_EVENTS.openCommand, show);
    const offCreate = ui.on(UI_EVENTS.openQuickCreate, show);
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); show();
      }
    };
    window.addEventListener("keydown", keydown);
    return () => { off(); offCreate(); window.removeEventListener("keydown", keydown); };
  }, []);
  const needle = query.trim().toLowerCase();
  const visible = modules.filter((m) => canAccessModule(m.url) &&
    `${m.title} ${m.group} ${m.desc}`.toLowerCase().includes(needle));
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl max-h-[85dvh]">
        <DialogTitle>Find a module</DialogTitle>
        <DialogDescription>Open a workspace available to your current role. Create records from its connected forms.</DialogDescription>
        <Input aria-label="Search available modules" placeholder="Search by name or category…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="max-h-[55dvh] overflow-y-auto space-y-1" aria-label="Available modules">
          {visible.map((m) => {
            const Icon = m.icon;
            return <Button key={m.url} variant="ghost" className="h-auto w-full justify-start whitespace-normal py-3 text-left" onClick={() => {
              setOpen(false); void navigate({ to: m.url as never });
            }}><Icon className="shrink-0 text-primary" /><span className="min-w-0"><span className="block">{m.title}</span><span className="block text-xs font-normal text-muted-foreground">{m.group}</span></span></Button>;
          })}
          {!visible.length && <p className="py-6 text-center text-sm text-muted-foreground">No available modules match your search.</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}