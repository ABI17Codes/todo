// src/App.jsx
import React, { useContext, useEffect } from 'react'; 
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs'; 
import { Moon, Sun, Trash2, Keyboard } from 'lucide-react';
import ThemeContext from './context/ThemeContext';
import { useTodos } from './hooks/useTodos';
import AddTodoForm from './components/AddTodoForm';
import SearchBar from './components/Search';
import CategoryFilter from './components/CategoryFilter';
import { Label } from '@radix-ui/react-select';

function App() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    stats,
  } = useTodos();

  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('input[type="text"]')?.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        toggleTheme();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        document.querySelector('input[type="text"]')?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [toggleTheme]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Todo List
            </h1>
            <p className="text-muted-foreground mt-2">Stay organized and productive</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="h-10 w-10"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
        </div>

        {/* Add Todo Form */}
        <AddTodoForm onSubmit={addTodo} categories={categories} />

        {/* Filters */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              <div className="space-y-2">
                <Label>Filter by Status</Label>
                <Tabs value={filter} onValueChange={setFilter} className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="active">Active</TabsTrigger>
                    <TabsTrigger value="completed">Completed</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Todo List */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Your Todos</span>
              {stats.completed > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCompleted}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Completed ({stats.completed})
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                {searchTerm || selectedCategory !== 'all' || filter !== 'all'
                  ? 'No todos match your current filters'
                  : 'No todos yet. Add your first todo above!'}
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground space-y-2">
          <div>
            Created by <strong>John Doe</strong> | 
            GitHub: <a 
              href="https://github.com/johndoe/enhanced-todo-app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              github.com/johndoe/enhanced-todo-app
            </a> | 
            Live: <a 
              href="https://enhanced-todo-app.netlify.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              enhanced-todo-app.netlify.app
            </a>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Keyboard className="h-4 w-4" />
            <span>Shortcuts: Ctrl+K (Search) • Ctrl+D (Dark Mode) • Ctrl+N (New Todo)</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;