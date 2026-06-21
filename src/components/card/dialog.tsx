import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog"

export default function DialogComponent({ open, onOpenChange, dialogTitle = " dialogTitle", dialogContent }: { open: boolean, onOpenChange: (open: boolean) => void, dialogTitle: React.ReactNode, dialogContent: React.ReactNode }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-parchment" >
        <DialogHeader>
          <DialogTitle >{dialogTitle}</DialogTitle>
            {dialogContent}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}