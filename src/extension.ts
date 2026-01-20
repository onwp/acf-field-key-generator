import * as vscode from 'vscode';

/**
 * Generates an ACF-compatible key with the given prefix.
 * Format: [prefix]_[hex_timestamp][random_hex]
 * Example: field_68775e5ca102e
 */
function generateACFKey(prefix: 'field' | 'group'): string {
    const timestamp = Math.floor(Date.now() / 1000).toString(16);
    const random = Math.random().toString(16).substring(2, 7);
    return `${prefix}_${timestamp}${random}`;
}

/**
 * Handles key generation: inserts at cursor (if editor active) and copies to clipboard.
 */
async function handleKeyGeneration(prefix: 'field' | 'group'): Promise<void> {
    const key = generateACFKey(prefix);
    const editor = vscode.window.activeTextEditor;

    // Copy to clipboard
    await vscode.env.clipboard.writeText(key);

    // Insert at cursor if editor is active
    if (editor) {
        await editor.edit(editBuilder => {
            editor.selections.forEach(selection => {
                editBuilder.replace(selection, key);
            });
        });
    }

    // Show notification
    vscode.window.showInformationMessage(`ACF key copied: ${key}`);
}

export function activate(context: vscode.ExtensionContext): void {
    // Register field key command
    const fieldKeyCommand = vscode.commands.registerCommand(
        'acf-key-generator.generateFieldKey',
        () => handleKeyGeneration('field')
    );

    // Register group key command
    const groupKeyCommand = vscode.commands.registerCommand(
        'acf-key-generator.generateGroupKey',
        () => handleKeyGeneration('group')
    );

    context.subscriptions.push(fieldKeyCommand, groupKeyCommand);
}

export function deactivate(): void {}
