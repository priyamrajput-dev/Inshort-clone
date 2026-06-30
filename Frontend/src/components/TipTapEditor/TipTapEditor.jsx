import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import {
  FaBold, FaItalic, FaUnderline, FaListUl, FaListOl,
  FaQuoteLeft, FaCode, FaLink, FaImage, FaUndo, FaRedo,
  FaParagraph, FaMinus
} from 'react-icons/fa';

export const TipTapEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
      }),
      Image,
    ],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON());
    },
  });

  // Sync value from parent if it changes outside (e.g. initial load in Edit mode)
  React.useEffect(() => {
    if (editor && value) {
      const currentJSON = editor.getJSON();
      if (JSON.stringify(currentJSON) !== JSON.stringify(value)) {
        editor.commands.setContent(value);
      }
    }
  }, [value, editor]);

  if (!editor) {
    return null;
  }

  const addLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const url = window.prompt('Enter Image URL:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const btnClass = (isActive) =>
    `p-2 text-sm font-medium border rounded transition-all active:scale-95 flex items-center justify-center ${
      isActive
        ? 'bg-primary-500 text-white border-primary-500 shadow-sm'
        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
    }`;

  return (
    <div className="w-full">
      {/* Toolbar Controls */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-slate-50 border border-slate-200 border-b-0 rounded-t-lg">
        {/* Formatting Group */}
        <div className="flex items-center border-r border-slate-200 pr-2 mr-0.5 gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={btnClass(editor.isActive('bold'))}
            title="Bold"
          >
            <FaBold />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={btnClass(editor.isActive('italic'))}
            title="Italic"
          >
            <FaItalic />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={btnClass(editor.isActive('underline'))}
            title="Underline"
          >
            <FaUnderline />
          </button>
        </div>

        {/* Headings Group */}
        <div className="flex items-center border-r border-slate-200 pr-2 mr-0.5 gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={btnClass(editor.isActive('heading', { level: 1 }))}
            title="Heading 1"
          >
            H1
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={btnClass(editor.isActive('heading', { level: 2 }))}
            title="Heading 2"
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={btnClass(editor.isActive('paragraph'))}
            title="Paragraph"
          >
            <FaParagraph />
          </button>
        </div>

        {/* Lists Group */}
        <div className="flex items-center border-r border-slate-200 pr-2 mr-0.5 gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={btnClass(editor.isActive('bulletList'))}
            title="Bullet List"
          >
            <FaListUl />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={btnClass(editor.isActive('orderedList'))}
            title="Numbered List"
          >
            <FaListOl />
          </button>
        </div>

        {/* Blockquote & Code Group */}
        <div className="flex items-center border-r border-slate-200 pr-2 mr-0.5 gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={btnClass(editor.isActive('blockquote'))}
            title="Blockquote"
          >
            <FaQuoteLeft />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={btnClass(editor.isActive('codeBlock'))}
            title="Code Block"
          >
            <FaCode />
          </button>
        </div>

        {/* Links & Embeds */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={addLink}
            className={btnClass(editor.isActive('link'))}
            title="Add Link"
          >
            <FaLink />
          </button>
          <button
            type="button"
            onClick={addImage}
            className="p-2 text-sm font-medium border rounded transition-all active:scale-95 bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            title="Add Image URL"
          >
            <FaImage />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className="p-2 text-sm font-medium border rounded transition-all active:scale-95 bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            title="Horizontal Divider"
          >
            <FaMinus />
          </button>
        </div>

        {/* History Controls */}
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-2 text-sm border rounded bg-white text-slate-700 border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Undo"
          >
            <FaUndo />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-2 text-sm border rounded bg-white text-slate-700 border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Redo"
          >
            <FaRedo />
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="border border-slate-200 rounded-b-lg p-4 min-h-[250px] bg-white focus-within:border-primary-400 transition-colors">
        <EditorContent
          editor={editor}
          className="prose max-w-none outline-none min-h-[220px] text-slate-800 leading-relaxed font-sans text-base prose-slate"
        />
      </div>
    </div>
  );
};

// Safe JSON document renderer helper for displaying content on details pages
export const renderTipTapContent = (doc) => {
  if (!doc) return null;
  if (typeof doc === 'string') {
    try {
      doc = JSON.parse(doc);
    } catch (e) {
      return <p className="text-slate-700 text-base leading-relaxed mb-4">{doc}</p>;
    }
  }

  if (!doc.content) return null;

  return doc.content.map((node, index) => {
    switch (node.type) {
      case 'paragraph':
        return (
          <p key={index} className="text-slate-700 text-base leading-relaxed mb-4">
            {renderNodeText(node)}
          </p>
        );
      case 'heading':
        const headingClass = node.attrs?.level === 1
          ? 'text-2xl md:text-3xl font-extrabold text-slate-800 mt-6 mb-3'
          : 'text-xl md:text-2xl font-bold text-slate-800 mt-5 mb-2';
        const HeadingTag = node.attrs?.level === 1 ? 'h2' : 'h3';
        return (
          <HeadingTag key={index} className={headingClass}>
            {renderNodeText(node)}
          </HeadingTag>
        );
      case 'bulletList':
        return (
          <ul key={index} className="list-disc pl-6 mb-4 space-y-1.5 text-slate-700">
            {node.content?.map((li, i) => (
              <li key={i}>{renderNodeText(li)}</li>
            ))}
          </ul>
        );
      case 'orderedList':
        return (
          <ol key={index} className="list-decimal pl-6 mb-4 space-y-1.5 text-slate-700">
            {node.content?.map((li, i) => (
              <li key={i}>{renderNodeText(li)}</li>
            ))}
          </ol>
        );
      case 'blockquote':
        return (
          <blockquote
            key={index}
            className="border-l-4 border-primary-500 pl-4 py-1.5 my-4 italic text-slate-500 bg-slate-50 rounded-r"
          >
            {node.content?.map((child, i) => renderTipTapContent({ content: [child] }))}
          </blockquote>
        );
      case 'codeBlock':
        return (
          <pre
            key={index}
            className="bg-slate-100 p-4 rounded-lg overflow-x-auto font-mono text-sm text-slate-800 my-4 border border-slate-200"
          >
            <code>{renderNodeText(node)}</code>
          </pre>
        );
      case 'horizontalRule':
        return <hr key={index} className="border-slate-200 my-6" />;
      case 'image':
        return (
          <div key={index} className="my-6 text-center">
            <img
              src={node.attrs?.src}
              alt={node.attrs?.alt}
              className="max-w-full h-auto rounded-lg shadow-sm mx-auto object-contain"
            />
          </div>
        );
      default:
        return null;
    }
  });
};

const renderNodeText = (node) => {
  if (!node.content) return '';
  return node.content.map((textNode, index) => {
    let content = textNode.text;
    if (textNode.marks) {
      textNode.marks.forEach((mark) => {
        if (mark.type === 'bold') {
          content = <strong key={index} className="font-bold">{content}</strong>;
        }
        if (mark.type === 'italic') {
          content = <em key={index} className="italic">{content}</em>;
        }
        if (mark.type === 'underline') {
          content = <span key={index} className="underline">{content}</span>;
        }
        if (mark.type === 'link') {
          content = (
            <a
              key={index}
              href={mark.attrs?.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 font-bold hover:underline"
            >
              {content}
            </a>
          );
        }
      });
    }
    return content || textNode.text;
  });
};

export default TipTapEditor;
