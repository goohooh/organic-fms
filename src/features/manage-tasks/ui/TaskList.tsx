"use client";

import { useState } from "react";
import { CheckCircle, Circle, Plus, User } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/lib/utils";

interface Task {
    id: string;
    title: string;
    assignee?: string;
    completed: boolean;
    dueDate: string;
}

export function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: "1", title: "Water the North Field", assignee: "John", completed: false, dueDate: "Today" },
        { id: "2", title: "Check for pests in Greenhouse", assignee: "Sarah", completed: true, dueDate: "Yesterday" },
        { id: "3", title: "Order compost", completed: false, dueDate: "Tomorrow" },
    ]);
    const [newTask, setNewTask] = useState("");

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([
            ...tasks,
            { id: Date.now().toString(), title: newTask, completed: false, dueDate: "Today" }
        ]);
        setNewTask("");
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-bold">Tasks</CardTitle>
                <div className="text-sm text-muted-foreground">
                    {tasks.filter(t => t.completed).length}/{tasks.length} completed
                </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={addTask} className="flex gap-2 mb-4">
                    <Input
                        placeholder="Add a new task..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                    />
                    <Button type="submit" size="icon">
                        <Plus className="h-4 w-4" />
                    </Button>
                </form>
                <div className="space-y-2">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className={cn(
                                "flex items-center justify-between p-3 border rounded-lg transition-colors",
                                task.completed ? "bg-muted/50" : "bg-card hover:bg-muted/20"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <button onClick={() => toggleTask(task.id)} className="text-primary">
                                    {task.completed ? (
                                        <CheckCircle className="h-5 w-5" />
                                    ) : (
                                        <Circle className="h-5 w-5" />
                                    )}
                                </button>
                                <div className={cn("flex flex-col", task.completed && "line-through text-muted-foreground")}>
                                    <span className="font-medium text-sm">{task.title}</span>
                                    <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                                </div>
                            </div>
                            {task.assignee && (
                                <div className="flex items-center gap-1 text-xs bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full">
                                    <User className="h-3 w-3" />
                                    {task.assignee}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
