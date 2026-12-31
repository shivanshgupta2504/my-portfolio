async function main() {
  try {
    // Import inside the try block because each content module validates its
    // files while loading. This keeps failures concise instead of printing a stack trace.
    const [{ validateProjectContent }, { validateBlogContent }] = await Promise.all([
      import("../lib/projects"),
      import("../lib/blog"),
    ]);
    const projectCount = validateProjectContent();
    const postCount = validateBlogContent();
    console.log(`Content is valid (${projectCount} projects, ${postCount} blog posts).`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

void main();
