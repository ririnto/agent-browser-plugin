const executable = Bun.which("agent-browser");
const child = Bun.spawn(
  executable ? [executable, "mcp"] : ["bun", "x", "agent-browser", "mcp"],
  { stdio: ["inherit", "inherit", "inherit"] },
);
process.exitCode = await child.exited;
if (child.signalCode) {
  process.kill(process.pid, child.signalCode);
}
