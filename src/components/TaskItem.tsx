import React from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2, CheckCircle, Circle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface TaskItemProps {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed";
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, status: "pending" | "completed") => void;
}

const TaskItem = ({
  id = "1",
  title = "Sample Task",
  description = "This is a sample task description to show how the task item looks.",
  dueDate = "2023-12-31",
  priority = "medium",
  status = "pending",
  onEdit = () => {},
  onDelete = () => {},
  onToggleStatus = () => {},
}: TaskItemProps) => {
  // Priority color mapping
  const priorityColors = {
    high: "bg-red-100 text-red-800 border-red-300",
    medium: "bg-orange-100 text-orange-800 border-orange-300",
    low: "bg-green-100 text-green-800 border-green-300",
  };

  const priorityBadgeVariants = {
    high: "destructive",
    medium: "secondary",
    low: "outline",
  } as const;

  // Format date to be more readable
  const formattedDate = new Date(dueDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="w-full bg-background"
    >
      <Card
        className={`p-4 mb-3 border-l-4 ${status === "completed" ? "border-l-gray-300 opacity-70" : `border-l-${priority === "high" ? "red" : priority === "medium" ? "orange" : "green"}-500`}`}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() =>
                        onToggleStatus(
                          id,
                          status === "pending" ? "completed" : "pending",
                        )
                      }
                    >
                      {status === "completed" ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      {status === "completed"
                        ? "Mark as pending"
                        : "Mark as completed"}
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <div>
                <h3
                  className={`text-lg font-medium ${status === "completed" ? "line-through text-gray-500" : ""}`}
                >
                  {title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-1">
                  {description}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 mr-2">
              <Badge variant={priorityBadgeVariants[priority]}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
              </Badge>
              <span className="text-xs text-gray-500">
                Due: {formattedDate}
              </span>
            </div>

            <div className="flex items-center">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(id)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Edit task</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Task</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete this task? This action
                      cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(id)}
                      className="bg-red-500 hover:bg-red-600"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default TaskItem;
