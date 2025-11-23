const formatter = new Intl.DateTimeFormat("en-UK", {
  dateStyle: "short",
  timeStyle: "medium",
});

export const formatDate = (date: Date) => formatter.format(date);
