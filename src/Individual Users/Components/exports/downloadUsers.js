const userFields = ["name", "email", "project", "role", "status", "joined"];

export function downloadUsers(users, format = "csv", fileName = "users") {
  const content = format === "json"
    ? JSON.stringify(users, null, 2)
    : [
        userFields.join(","),
        ...users.map((user) =>
          userFields
            .map((field) => `"${String(user[field] ?? "").replaceAll('"', '""')}"`)
            .join(","),
        ),
      ].join("\r\n");
  const mimeType = format === "json" ? "application/json" : "text/csv;charset=utf-8";
  const blob = new Blob(["\uFEFF", content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${fileName}.${format}`;
  link.click();
  URL.revokeObjectURL(url);
}