interface NewsletterFormData {
    email: string;
}

class NewsletterForm {
    private form: HTMLFormElement;
    private emailInput: HTMLInputElement;
    private emailError: HTMLElement;
    private successMessage: HTMLElement;

    constructor() {
        this.form = document.getElementById('newsletterForm') as HTMLFormElement;
        this.emailInput = document.getElementById('email') as HTMLInputElement;
        this.emailError = document.getElementById('emailError') as HTMLElement;
        this.successMessage = document.getElementById('formSuccess') as HTMLElement;

        this.init();
    }

    private init(): void {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        this.emailInput.addEventListener('input', this.clearError.bind(this));
    }

    private handleSubmit(event: Event): void {
        event.preventDefault();

        if (this.validateForm()) {
            this.submitForm();
        }
    }

    private validateForm(): boolean {
        const email = this.emailInput.value.trim();
        let isValid = true;

        this.clearError();

        if (!this.isValidEmail(email)) {
            this.showError('Пожалуйста, введите корректный email адрес');
            isValid = false;
        }

        return isValid;
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    private showError(message: string): void {
        this.emailError.textContent = message;
        this.emailError.style.display = 'block';
        this.emailInput.classList.add('error');
    }

    private clearError(): void {
        this.emailError.style.display = 'none';
        this.emailInput.classList.remove('error');
    }

    private async submitForm(): Promise<void> {
        const formData: NewsletterFormData = {
            email: this.emailInput.value.trim()
        };

        try {
            await this.simulateApiCall(formData);
            this.showSuccess();
            this.form.reset();
        } catch (error) {
            this.showError('Произошла ошибка. Пожалуйста, попробуйте еще раз.');
        }
    }

    private simulateApiCall(data: NewsletterFormData): Promise<void> {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 1000);
        });
    }

    private showSuccess(): void {
        this.successMessage.style.display = 'block';
        setTimeout(() => {
            this.successMessage.style.display = 'none';
        }, 5000);
    }
}

class SmoothScroll {
    constructor() {
        this.init();
    }

    private init(): void {
        const navLinks = document.querySelectorAll('a[href^="#"]');

        navLinks.forEach(link => {
            link.addEventListener('click', this.handleClick.bind(this));
        });
    }

    private handleClick(event: Event): void {
        event.preventDefault();
        const target = event.target as HTMLAnchorElement;
        const targetId = target.getAttribute('href')?.substring(1);

        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NewsletterForm();
    new SmoothScroll();
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.feature').forEach((el) => {
        observer.observe(el);
    });
}