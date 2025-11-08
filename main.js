const form = document.getElementById('userForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('success-message');

// Funzione di validazione in tempo reale
function validateInput(input, condition, errorMsg, errorElementId) {
    if (!condition) {
        input.classList.add('error-border');
        input.classList.remove('success-border');
        document.getElementById(errorElementId).textContent = errorMsg;
    } else {
        input.classList.remove('error-border');
        input.classList.add('success-border');
        document.getElementById(errorElementId).textContent = "";
    }

    activeSubmitButton();
}

function activeSubmitButton() {
    const allValid =
        form.name.classList.contains('success-border') &&
        form.surname.classList.contains('success-border') &&
        form.age.classList.contains('success-border') &&
        form.address.classList.contains('success-border') &&
        form.cap.classList.contains('success-border') &&
        form.email.classList.contains('success-border') &&
        form.password.classList.contains('success-border') &&
        form.confirmPassword.classList.contains('success-border');

    submitBtn.disabled = !allValid; 
}


// Input per validazione in tempo reale
form.name.addEventListener('input', () => {
    validateInput(form.name, form.name.value.trim() && isNaN(form.name.value[0]), "Il nome non può essere vuoto o iniziare con un numero", "error-name");
});
form.surname.addEventListener('input', () => {
    validateInput(form.surname, form.surname.value.trim() && isNaN(form.surname.value[0]), "Il cognome non può essere vuoto o iniziare con un numero", "error-surname");
});
form.age.addEventListener('input', () => {
    validateInput(form.age, form.age.value > 0, "Inserisci un'età valida", "error-age");
});
form.address.addEventListener('input', () => {
    validateInput(form.address, form.address.value.trim(), "L'indirizzo è obbligatorio", "error-address");
});
form.cap.addEventListener('input', () => {
    validateInput(form.cap, form.cap.value.length === 5 && !isNaN(form.cap.value), "CAP non valido", "error-cap");
});
form.email.addEventListener('input', () => {
    validateInput(form.email, form.email.value.includes('@'), "Email non valida", "error-email");
});
form.password.addEventListener('input', () => {
    validateInput(form.password, form.password.value.length >= 6, "Password troppo corta", "error-password");
});
form.confirmPassword.addEventListener('input', () => {
    validateInput(form.confirmPassword, form.confirmPassword.value === form.password.value, "Le password non coincidono", "error-confirmPassword");
});

// Blocca il caricamento della pagina in automatico
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    

    // Oggetto da inviare/salvare
    const user = {
        name: form.name.value.trim(),
        surname: form.surname.value.trim(),
        age: form.age.value,
        address: form.address.value.trim(),
        cap: form.cap.value.trim(),
        email: form.email.value.trim(),
        password: form.password.value,
        confirmPassword: form.confirmPassword.value,
        isMarried: form.isMarried.checked,
        isActive: form.isActive.checked
    };

    // Salva tutto l user
    localStorage.setItem('user', JSON.stringify(user));

    // Invia l user
    try {
        const response = await fetch('https://dummyjson.com/users/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });
        const data = await response.json();

    //Messaggio successo/errore e disabilita nuovamente il bottone per l invio

        successMessage.textContent = "Registrazione avvenuta con successo!";
        form.reset();
        submitBtn.disabled = true;
        console.log("Risposta dal server:", data);
    } catch (error) {
        successMessage.textContent = "Errore durante la registrazione.";
        console.error(error);
    }
});
