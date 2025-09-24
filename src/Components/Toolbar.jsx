function Toolbar({ clearContent, insertMarkdown }) {
  return (
    <div className="toolbar">
      <button onClick={clearContent} className="toolbar-btn clear-btn" title="Clear All">Clear</button>
      <button onClick={() => insertMarkdown('h1')} className="toolbar-btn" title="Heading 1">H1</button>
      <button onClick={() => insertMarkdown('h2')} className="toolbar-btn" title="Heading 2">H2</button>
      <button onClick={() => insertMarkdown('h3')} className="toolbar-btn" title="Heading 3">H3</button>
      <button onClick={() => insertMarkdown('bold')} className="toolbar-btn" title="Bold">B</button>
      <button onClick={() => insertMarkdown('italic')} className="toolbar-btn" title="Italic">I</button>
      <button onClick={() => insertMarkdown('strikethrough')} className="toolbar-btn" title="Strikethrough">S</button>
      <button onClick={() => insertMarkdown('list')} className="toolbar-btn" title="Bullet List">•</button>
      <button onClick={() => insertMarkdown('orderedList')} className="toolbar-btn" title="Numbered List">1.</button>
      <button onClick={() => insertMarkdown('checkbox')} className="toolbar-btn" title="Task List">☐</button>
      <button onClick={() => insertMarkdown('link')} className="toolbar-btn" title="Link">🔗</button>
      <button onClick={() => insertMarkdown('code')} className="toolbar-btn" title="Inline Code">`</button>
      <button onClick={() => insertMarkdown('codeBlock')} className="toolbar-btn" title="Code Block">```</button>
      <button onClick={() => insertMarkdown('quote')} className="toolbar-btn" title="Quote">"</button>
    </div>
  );
}

export default Toolbar;