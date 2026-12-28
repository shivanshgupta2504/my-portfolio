async function main() {
  try {
    // Import inside the try block because validation runs while lib/projects.ts
    // is loaded. This keeps failures concise instead of printing a stack trace.
    const { validateProjectContent } = await import("../lib/projects");
    const count = validateProjectContent();
    console.log(`Project content is valid (${count} files).`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

void main();
