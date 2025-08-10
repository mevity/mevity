import React from 'react';

const CanadaFlagIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" {...props}>
    <path fill="#d52b1e" d="M0 0h1000v500H0z" />
    <path fill="#fff" d="M250 0h500v500H250z" />
    <path
      fill="#d52b1e"
      d="m499.8 349.8-59.4-20.2 6-36.2-38.3 14.5-23.4-33 13.9-38.8-38.4-15.1 33-23.7-33-23.7 38.4-15-13.9-38.9 23.4-33-38.2 14.5 5.9-36.2 59.4-20.2v105.1h-41.2l52.5 59.2 52.4-59.2h-41.1V349.8zm.3-219.7 13.1 7.4 2.5-15.3-15.6 2.3z"
    />
  </svg>
);

export default CanadaFlagIcon;
