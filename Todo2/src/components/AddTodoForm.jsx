// src/components/AddTodoForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus } from 'lucide-react';

const AddTodoForm = ({ onSubmit, categories }) => {
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm({
    defaultValues: {
      text: '',
      category: 'personal',
      dueDate: ''
    }
  });

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 p-6 border rounded-lg bg-card">
      <div className="space-y-2">
        <Label htmlFor="text">Todo Item</Label>
        <Input
          id="text"
          placeholder="What needs to be done?"
          {...register('text', {
            required: 'Todo text is required',
            minLength: { value: 2, message: 'Todo must be at least 2 characters' },
            maxLength: { value: 100, message: 'Todo must be less than 100 characters' }
          })}
        />
        {errors.text && (
          <p className="text-sm text-destructive">{errors.text.message}</p>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select onValueChange={(value) => setValue('category', value)} defaultValue="personal">
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate">Due Date (Optional)</Label>
          <Input 
            id="dueDate"
            type="date" 
            min={new Date().toISOString().split('T')[0]}
            {...register('dueDate')} 
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add Todo
      </Button>
    </form>
  );
};

export default AddTodoForm;