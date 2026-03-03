import type { Job } from '../types'

export const MOCK_JOBS: Job[] = [
    {
        id: 1, title: 'Visual Designer', company: 'Twitter', location: 'New York, USA',
        category: 'Design', description: 'We are looking for a talented Visual Designer to join our growing team. You will work closely with product and engineering to craft beautiful interfaces.',
        job_type: 'Full Time', salary: '$80k–$100k', featured: 1, logo_color: '#1DA1F2', created_at: '2026-03-01T10:00:00',
    },
    {
        id: 2, title: 'Product Designer', company: 'Dribbble', location: 'Remote',
        category: 'Design', description: 'Dribbble is seeking a Product Designer to help shape the future of our platform. You will own end-to-end design of key product features.',
        job_type: 'Full Time', salary: '$90k–$120k', featured: 1, logo_color: '#EA4C89', created_at: '2026-03-01T09:00:00',
    },
    {
        id: 3, title: 'Jr. UX Designer', company: 'Pinterest', location: 'Los Angeles, USA',
        category: 'Design', description: 'Join Pinterest as a Jr. UX Designer and help us craft intuitive, delightful experiences for our global user base.',
        job_type: 'Full Time', salary: '$65k–$80k', featured: 1, logo_color: '#E60023', created_at: '2026-03-01T08:00:00',
    },
    {
        id: 4, title: 'Marketing Coordinator', company: 'Nomad', location: 'Paris, FR',
        category: 'Marketing', description: 'We are hiring a Marketing Coordinator to support campaigns across digital channels. Responsibilities include content scheduling and analytics reporting.',
        job_type: 'Full Time', salary: '$55k–$70k', featured: 1, logo_color: '#6C63FF', created_at: '2026-02-28T10:00:00',
    },
    {
        id: 5, title: 'Brand Strategist', company: 'Maze', location: 'Toronto, CA',
        category: 'Marketing', description: 'Maze is looking for a Brand Strategist to define and evolve our brand identity. You will develop messaging frameworks and conduct competitive analysis.',
        job_type: 'Full Time', salary: '$75k–$95k', featured: 1, logo_color: '#FF6B35', created_at: '2026-02-28T09:00:00',
    },
    {
        id: 6, title: 'Finance Manager', company: 'FundHouse', location: 'Chicago, USA',
        category: 'Finance', description: 'FundHouse seeks a Finance Manager to oversee financial planning and analysis. You will manage budgeting cycles and build financial models.',
        job_type: 'Full Time', salary: '$95k–$125k', featured: 1, logo_color: '#10B981', created_at: '2026-02-27T10:00:00',
    },
    {
        id: 7, title: 'Senior Accountant', company: 'Kraken', location: 'Austin, USA',
        category: 'Finance', description: 'Join Kraken as a Senior Accountant responsible for month-end close, reconciliations, and compliance reporting.',
        job_type: 'Full Time', salary: '$85k–$110k', featured: 1, logo_color: '#5E2BFF', created_at: '2026-02-27T09:00:00',
    },
    {
        id: 8, title: 'Frontend Engineer', company: 'Stripe', location: 'San Francisco, USA',
        category: 'Technology', description: 'Stripe is looking for a Frontend Engineer to build and maintain our developer dashboard using React and TypeScript.',
        job_type: 'Full Time', salary: '$130k–$170k', featured: 1, logo_color: '#635BFF', created_at: '2026-02-26T10:00:00',
    },
]

export const MOCK_LATEST_JOBS: Job[] = [
    {
        id: 9, title: 'Backend Engineer', company: 'Shopify', location: 'Ottawa, CA',
        category: 'Technology', description: 'Join Shopify as a Backend Engineer and help scale our Commerce Platform.',
        job_type: 'Full Time', salary: '$120k–$160k', featured: 1, logo_color: '#96BF48', created_at: '2026-02-25T10:00:00',
    },
    {
        id: 10, title: 'HR Business Partner', company: 'Notion', location: 'New York, USA',
        category: 'Human Resource', description: 'Notion is hiring an HR Business Partner to support product and engineering teams.',
        job_type: 'Full Time', salary: '$100k–$130k', featured: 1, logo_color: '#000000', created_at: '2026-02-25T09:00:00',
    },
    {
        id: 11, title: 'Sales Development Rep', company: 'HubSpot', location: 'Boston, USA',
        category: 'Sales', description: 'HubSpot is looking for enthusiastic SDRs to grow our pipeline.',
        job_type: 'Full Time', salary: '$50k–$65k + OTE', featured: 0, logo_color: '#FF7A59', created_at: '2026-02-24T10:00:00',
    },
    {
        id: 12, title: 'Business Analyst', company: 'Adobe', location: 'Seattle, USA',
        category: 'Business', description: 'Adobe seeks a Business Analyst to bridge business needs with technical solutions.',
        job_type: 'Full Time', salary: '$85k–$105k', featured: 0, logo_color: '#FF0000', created_at: '2026-02-24T09:00:00',
    },
    {
        id: 4, title: 'Marketing Coordinator', company: 'Nomad', location: 'Paris, FR',
        category: 'Marketing', description: 'We are hiring a Marketing Coordinator to support campaigns across digital channels.',
        job_type: 'Full Time', salary: '$55k–$70k', featured: 1, logo_color: '#6C63FF', created_at: '2026-02-23T10:00:00',
    },
    {
        id: 8, title: 'Frontend Engineer', company: 'Stripe', location: 'San Francisco, USA',
        category: 'Technology', description: 'Stripe is looking for a Frontend Engineer to build the next generation of developer tools.',
        job_type: 'Full Time', salary: '$130k–$170k', featured: 1, logo_color: '#635BFF', created_at: '2026-02-22T10:00:00',
    },
]

export const CATEGORIES = [
    { name: 'Design', jobs: 235, icon: 'design' },
    { name: 'Sales', jobs: 756, icon: 'sales' },
    { name: 'Marketing', jobs: 140, icon: 'marketing' },
    { name: 'Finance', jobs: 325, icon: 'finance' },
    { name: 'Technology', jobs: 436, icon: 'tech' },
    { name: 'Engineering', jobs: 542, icon: 'eng' },
    { name: 'Business', jobs: 211, icon: 'business' },
    { name: 'Human Resource', jobs: 346, icon: 'hr' },
]
