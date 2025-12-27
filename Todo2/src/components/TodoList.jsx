// src/components/TodoItem.jsx
import React from 'react';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Trash2 } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  const getCategoryVariant = (category) => {
    const variants = {
      work: 'default',
      personal: 'secondary',
      shopping: 'outline',
      urgent: 'destructive'
    };
    return variants[category] || 'default';
  };

  return (
    <Card className={`mb-2 transition-all hover:shadow-md ${
      isOverdue ? 'border-l-4 border-l-destructive' : ''
    }`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <Checkbox
              checked={todo.completed}
              onCheckedChange={() => onToggle(todo.id)}
              className="mt-1"
            />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium leading-none ${
                todo.completed ? 'line-through text-muted-foreground' : ''
              }`}>
                {todo.text}
              </p>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge variant={getCategoryVariant(todo.category)}>
                  {todo.category}
                </Badge>
                {todo.dueDate && (
                  <div className={`flex items-center gap-1 text-xs ${
                    isOverdue ? 'text-destructive' : 'text-muted-foreground'
                  }`}>
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(todo.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(todo.id)}
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TodoItem;