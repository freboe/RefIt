import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('refit.copyRef', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    const doc = editor.document;
    const sel = editor.selection;
    const relativePath = vscode.workspace.asRelativePath(doc.uri);
    const startLine = sel.start.line + 1;
    const endLine = sel.end.line + 1;

    let ref: string;
    if (startLine === endLine) {
      ref = `${relativePath}#${startLine}`;
    } else {
      ref = `${relativePath}#${startLine}-${endLine}`;
    }

    vscode.env.clipboard.writeText(ref);
    vscode.window.setStatusBarMessage(`Copied: ${ref}`, 2000);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
