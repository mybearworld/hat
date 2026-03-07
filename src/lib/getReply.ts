export const getReply = (html: string): Reply | null => {
  const match = html.match(
    /^<blockquote>\s*<p>(?:💬 |↳ )@([^ ]+) <i>(.*)<\/i><\/p>\s*<script>(@[^@]*@\d*)<\/script>\s*<\/blockquote>([\s\S]*)$/,
  );
  if (match) {
    return {
      id: match[3]!,
      content: match[4]!,
      fallbackUsername: match[1]!,
      fallbackContent: match[2]!,
    };
  }
  return null;
};

export type Reply = {
  id: string;
  content: string;
  fallbackUsername: string;
  fallbackContent: string;
};
