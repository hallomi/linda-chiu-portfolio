// Vue Application
const { createApp } = Vue;

createApp({
    data() {
        return {
            currentPage: 'home',
            professionalProjects: projectsData.professional,
            sideProjects: projectsData.side,
            selectedProject: null
        }
    },
    computed: {
        featuredProjects() {
            // Return first 3 professional projects for home page preview
            return this.professionalProjects.slice(0, 3);
        }
    },
    methods: {
        viewProject(project) {
            this.selectedProject = project;
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        },
        closeModal() {
            this.selectedProject = null;
            // Restore body scroll
            document.body.style.overflow = 'auto';
        },
        smoothScroll(e) {
            e.preventDefault();
            const target = e.target.getAttribute('href');
            if (target.startsWith('#')) {
                document.querySelector(target)?.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    },
    mounted() {
        // Handle initial page load with hash
        const hash = window.location.hash.substring(1);
        if (hash) {
            this.currentPage = hash;
        }
        
        // Update URL when page changes
        this.$watch('currentPage', (newPage) => {
            window.location.hash = newPage;
        });
        
        // Close modal on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.selectedProject) {
                this.closeModal();
            }
        });
    }
}).mount('#app');