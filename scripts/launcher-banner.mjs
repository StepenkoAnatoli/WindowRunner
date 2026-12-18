// A pipe can split even the port number across reads. Only accept complete
// lines, and keep listening after the server announces its listening URL.
export function launcherBanner(stdout) {
  const ready = /^windows-runner listening on (http:\/\/\S+)\r?\n/m.exec(stdout);
  const ui = /^[ \t]*ui:[ \t]+(http:\/\/\S+)\r?\n/m.exec(stdout);
  return ready && ui ? ready[1] : null;
}
