import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin, { Separator } from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSave = () => {
    const contentState = editorState.getCurrentContent();
    const rawContent = convertToRaw(contentState);
    console.log('Saved content:', rawContent);
  };

  return (
    <div aria-label="Rich Text Editor">
      <Toolbar>
        {
          // Add toolbar buttons here
        }
        <Separator />
      </Toolbar>
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        plugins={[toolbarPlugin]}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default RichTextEditor;
