import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";

const CommonDialog = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = "default",
  showClose = true,
}) => {
  const sizeClasses = {
    sm: "sm:max-w-[425px]",
    default: "sm:max-w-[600px]",
    lg: "sm:max-w-[800px]",
    xl: "sm:max-w-[1000px]",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={sizeClasses[size]}>
        <DialogHeader>
          {title && <DialogTitle>{title}</DialogTitle>}
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <div className="py-4">{children}</div>

        {footer && <DialogFooter>{footer}</DialogFooter>}

        {/* {showClose && (
          <Button
            variant="ghost"
            className="absolute right-4 top-4"
            onClick={onClose}
          >
            ✕
          </Button>
        )} */}
      </DialogContent>
    </Dialog>
  );
};

export default CommonDialog;
