import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkEmoji from 'remark-emoji';
import Button from './button';
import { templates } from '../data/templates';
import './MarkdownEditor.css';
import Toolbar from './Toolbar';
import TemplateButtons from './TemplateButtons';
import QuickNav from './QuickNav';

function MarkdownEditor() {
  const [content, setContent] = useState();
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState('light');
  const [currentGroups, setCurrentGroups] = useState([]);

  const toggleTheme = () => {
    let newTheme;
    
    const randomChance = Math.random();
    
    if (randomChance < 0.1) {
      newTheme = 'purple';
    } else {
      newTheme = theme === 'light' ? 'dark' : 'light';
    }
    
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const applyTemplate = (templateKey) => {
    const newTemplate = templates[templateKey];
    const separator = content && content.trim() ? '\n\n---\n\n' : '';
    setContent((prevContent) => (prevContent || '') + separator + newTemplate);
  };

  const clearContent = () => {
    setContent('');
  };



  const copyContent = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error copying:', err);
    }
  };

  const insertMarkdown = (syntax) => {
    const textarea = document.getElementById('markdown-editor');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    
    let newText = '';
    switch (syntax) {
      case 'bold':
        newText = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        newText = `*${selectedText || 'italic text'}*`;
        break;
      case 'strikethrough':
        newText = `~~${selectedText || 'strikethrough text'}~~`;
        break;
      case 'h1':
        newText = `# ${selectedText || 'Title 1'}`;
        break;
      case 'h2':
        newText = `## ${selectedText || 'Title 2'}`;
        break;
      case 'h3':
        newText = `### ${selectedText || 'Title 3'}`;
        break;
      case 'list':
        newText = `- ${selectedText || 'list item'}`;
        break;
      case 'orderedList':
        newText = `1. ${selectedText || 'numbered item'}`;
        break;
      case 'checkbox':
        newText = `- [ ] ${selectedText || 'task item'}`;
        break;
      case 'link':
        newText = `[${selectedText || 'link text'}](url)`;
        break;
      case 'code':
        newText = `\`${selectedText || 'inline code'}\``;
        break;
      case 'codeBlock':
        newText = `\`\`\`\n${selectedText || 'code block'}\n\`\`\``;
        break;
      case 'quote':
        newText = `> ${selectedText || 'quote text'}`;
        break;
      default:
        return;
    }
    
    const newContent = content.substring(0, start) + newText + content.substring(end);
    setContent(newContent);
  };

  return (
    <div className="editor-container">
      <div className="main-content">
        <h1 className="title">
          MR Template Generator
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? '🌙 DARK' : theme === 'dark' ? '☀️ LIGHT' : '🔮 PURPLE'}
          </button>
        </h1>
        
        <div className="editor-grid">
          {/* Editor */}
          <div className="editor-panel">
            <div className="panel-header">
              <h2 className="panel-title">Editor</h2>
              <Toolbar clearContent={clearContent} insertMarkdown={insertMarkdown} />
            </div>
            <textarea
              id="markdown-editor"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="editor-textarea"
              placeholder="Type your markdown here..."
            />
          </div>

          {/* Preview */}
          <div className="preview-panel">
            <div className="panel-header">
              <h2 className="panel-title">Preview</h2>
              <Button onClick={copyContent} variant={copied ? "secondary" : "primary"}>
                {copied ? "Copied!" : "Copy content"}
              </Button>
            </div>
            <div className="preview-content">
              <ReactMarkdown remarkPlugins={[remarkGfm, remarkEmoji]}>{content || ''}</ReactMarkdown>
            </div>
          </div>
        </div>
        <TemplateButtons applyTemplate={applyTemplate} onGroupsChange={setCurrentGroups} />
      </div>
      <QuickNav currentGroups={currentGroups} />
    </div>
  );
}

export default MarkdownEditor;