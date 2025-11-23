const formatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeStyle: "medium",
});

export const formatDate = (date: Date) => formatter.format(date);
