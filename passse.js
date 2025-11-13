 // Elementos do DOM
        const modalOverlay = document.getElementById('modalOverlay');
        const modalClose = document.querySelector('.modal-close');
        const paymentForm = document.getElementById('paymentForm');
        const notification = document.getElementById('notification');
        const purchaseButtons = document.querySelectorAll('.btn-purchase');

        let selectedPlan = null;

        // Abrir modal
        purchaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const planType = this.dataset.type;
                const planName = this.dataset.plan;
                const planPrice = this.dataset.price;

                selectedPlan = { name: planName, price: planPrice, type: planType };

                if (planType === 'free') {
                    showNotification('Plano Starter ativado com sucesso!');
                } else {
                    openModal(planName, planPrice);
                }
            });
        });

        function openModal(planName, planPrice) {
            document.getElementById('planName').textContent = `Plano ${planName}`;
            document.getElementById('planPrice').textContent = `${planPrice}/mês`;
            modalOverlay.classList.add('active');
            document.body.classList.add('no-scroll');
            modalOverlay.setAttribute('aria-hidden', 'false');
        }

        // Fechar modal
        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
            modalOverlay.setAttribute('aria-hidden', 'true');
            paymentForm.reset();
            clearErrors();
        }

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Formatação de inputs
        const cardNumberInput = document.getElementById('cardNumber');
        const cardExpiryInput = document.getElementById('cardExpiry');
        const cardCvvInput = document.getElementById('cardCvv');

        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });

        cardExpiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });

        cardCvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });

        // Validação do formulário
        function validateForm() {
            let isValid = true;
            clearErrors();

            const cardName = document.getElementById('cardName').value.trim();
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const cardExpiry = document.getElementById('cardExpiry').value;
            const cardCvv = document.getElementById('cardCvv').value;

            if (!cardName || cardName.length < 3) {
                showError('cardName', 'Por favor, insira o nome do titular');
                isValid = false;
            }

            if (!cardNumber || cardNumber.length < 13) {
                showError('cardNumber', 'Número do cartão inválido');
                isValid = false;
            }

            const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
            if (!expiryRegex.test(cardExpiry)) {
                showError('cardExpiry', 'Data inválida (MM/AA)');
                isValid = false;
            }

            if (!cardCvv || cardCvv.length < 3) {
                showError('cardCvv', 'CVV inválido');
                isValid = false;
            }

            return isValid;
        }

        function showError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const errorElement = document.getElementById(fieldId + 'Error');
            field.classList.add('error');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        function clearErrors() {
            const errorMessages = document.querySelectorAll('.error-message');
            const errorInputs = document.querySelectorAll('.error');
            errorMessages.forEach(msg => msg.classList.remove('show'));
            errorInputs.forEach(input => input.classList.remove('error'));
        }

        // Submit do formulário
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateForm()) {
                closeModal();
                showNotification(`Plano ${selectedPlan.name} ativado com sucesso!`);
                paymentForm.reset();
            }
        });

        // Notificação
        function showNotification(message, isError = false) {
            notification.textContent = message;
            notification.classList.toggle('error', isError);
            notification.classList.add('show');

            setTimeout(() => {
                notification.classList.remove('show');
            }, 4000);
        }