// Small line icons (decorative: always paired with visible text or an aria-label)
const I=({d,size=20,fill='none',className=''})=><svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{d}</svg>;
export const Star=({on,...p})=><I fill={on?'currentColor':'none'} d={<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>} {...p}/>;
export const Verified=p=><I d={<><path d="M12 3 4.5 6v5.5c0 4.4 3.1 8 7.5 9.5 4.4-1.5 7.5-5.1 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/></>} {...p}/>;
export const Home=p=><I d={<path d="M4 10.5 12 4l8 6.5V20h-5v-6h-6v6H4z"/>} {...p}/>;
export const Grid=p=><I d={<><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></>} {...p}/>;
export const Coin=p=><I d={<><circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-.9-1.4-1.3-2.5-1.3-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.3 5 3.9 0 1.1-1 1.9-2.5 1.9-1.1 0-2-.4-2.5-1.3M12 6.8v1.4m0 7.6v1.4"/></>} {...p}/>;
export const Back=p=><I d={<path d="M19 12H5m6-6-6 6 6 6"/>} {...p}/>;
export const People=p=><I d={<><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8"/><circle cx="16.5" cy="9" r="2.3"/><path d="M16 14.3c2.3.2 4 1.7 4.5 4.2"/></>} {...p}/>;
export const More=p=><I d={<><circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/></>} {...p}/>;
