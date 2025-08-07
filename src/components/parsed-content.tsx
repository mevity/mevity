
import Link from 'next/link';
import React from 'react';

type ParsedContentProps = {
  content: string;
};

const ParsedContent: React.FC<ParsedContentProps> = ({ content }) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const mentionRegex = /@(\w+)/g;
  const hashtagRegex = /#(\w+)/g;

  const parts = content.split(/(@\w+|#\w+|https?:\/\/[^\s]+)/g).filter(Boolean);

  return (
    <p className="whitespace-pre-wrap">
      {parts.map((part, index) => {
        if (part.match(urlRegex)) {
            let href = part;
            if (part.startsWith('mevity.com/@')) {
                const username = part.substring('mevity.com/@'.length);
                href = `/user/${username}`;
                 return (
                    <Link key={index} href={href} className="text-primary hover:underline">
                        {`@${username}`}
                    </Link>
                );
            }
          return (
            <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {part}
            </a>
          );
        }
        if (part.match(mentionRegex)) {
          const username = part.substring(1);
          return (
            <Link key={index} href={`/user/${username}`} className="text-primary hover:underline">
              {part}
            </Link>
          );
        }
        if (part.match(hashtagRegex)) {
          const tag = part.substring(1);
          return (
            <Link key={index} href={`/tags/${tag}`} className="text-primary hover:underline">
              {part}
            </Link>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </p>
  );
};

export default ParsedContent;
