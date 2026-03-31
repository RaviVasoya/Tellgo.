export const countries = [
    { name: 'UAE', price: '$25' },
    { name: 'Thailand', price: '$20' },
    { name: 'Turkey', price: '$30' },
    { name: 'Morocco', price: '$17' },
    { name: 'Spain', price: '$30' },
    { name: 'Germany', price: '$35' },
];

export const notifications = [
    {
        title: "You're near our branch. Visit now and get 20% off.",
        subtitle: 'LONDON Prepaid eSIM',
        buttonLabel: 'View Offer',
        route: '/black-friday',
    },
    {
        title: 'Guess what? You won 10% off on your next USA eSIM.',
        subtitle: 'USA Prepaid eSIM',
        buttonLabel: 'See Plan',
        route: { pathname: '/plan-market', params: { country: 'USA' } },
        darkButton: true,
    },
];

export const esimPlanRows = {
    limited: [
        ['400GB', '30 Days', '5.550 KWD'],
        ['400GB', '30 Days', '5.550 KWD'],
        ['400GB', '30 Days', '5.550 KWD'],
        ['400GB', '30 Days', '5.550 KWD'],
    ],
    data: [
        ['400GB', '1000', '1000', '30 Days', '5.550 KWD'],
        ['400GB', '1000', '1000', '30 Days', '5.550 KWD'],
        ['400GB', '0', '0', '30 Days', '5.550 KWD'],
        ['400GB', '1000', '1000', '30 Days', '5.550 KWD'],
    ],
    unlimited: [
        ['Unlimited', '30 Days', '5.550 KWD'],
        ['Unlimited', '30 Days', '5.550 KWD'],
        ['Unlimited', '30 Days', '5.550 KWD'],
        ['Unlimited', '30 Days', '5.550 KWD'],
    ],
};

export const walletTransactions = [
    {
        title: 'Order Purchase Kuwait eSIM - 10GB - 7 Days',
        points: '+7 Points',
        type: 'up',
        date: '3 Mar 2024, 4:20 PM',
    },
    {
        title: 'Order Purchase Lebanon eSIM - 3GB - 10 Days',
        points: '+8 Points',
        type: 'up',
        date: '3 Mar 2024, 4:24 PM',
    },
    {
        title: 'Order Purchase Spain eSIM - 15GB - 3 Days',
        points: '-20 Points',
        type: 'down',
        date: '3 Mar 2024, 4:29 PM',
    },
];

export const accountMenu = [
    { label: 'Orders', route: '/orders', value: '' },
    { label: 'Account Information', route: '/account-information', value: '' },
    { label: 'Language', route: '/language', value: 'EN' },
    { label: 'GO Points', route: '/go-points', value: '' },
    { label: 'Wallet', route: '/wallet', value: 'KD 1667.00' },
    { label: 'Gift Cards', route: '/gift-card', value: '' },
    { label: 'Currency', route: '/currency', value: 'KWD' },
    { label: 'Contact Us', route: '/contact-us', value: '' },
    { label: 'Return & Refund Policy', route: '/return-policy', value: '' },
    { label: 'Rate App', route: '/rate-app', value: '' },
];
