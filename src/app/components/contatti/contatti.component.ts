import { Component, signal } from '@angular/core';
import { form, FormField, required, email } from '@angular/forms/signals';
import emailjs from '@emailjs/browser';

interface ContattoModello {
  nome: string;
  email: string;
  oggetto: string;
  messaggio: string;
}

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [FormField], // Necessario per la direttiva [formField]
  templateUrl: './contatti.component.html',
  styleUrls: ['./contatti.component.scss'],
})
export class ContattiComponent {
  // 1. Creiamo il modello iniziale
  contattoModel = signal<ContattoModello>({
    nome: '',
    email: '',
    oggetto: '',
    messaggio: '',
  });

  // 2. Creiamo il form con le validazioni
  contattoForm = form(this.contattoModel, (path) => {
    required(path.nome, { message: 'Il nome è richiesto' });
    required(path.email, { message: "L'email è richiesta" });
    email(path.email, { message: 'Inserisci un indirizzo email valido' });
    required(path.messaggio, { message: 'Il messaggio non può essere vuoto' });
  });

  invioInCorso = signal(false);

  onSubmit(event: Event) {
    event.preventDefault(); // Evita il refresh della pagina

    // Verifica la validità globale chiamando il FieldTree come funzione
    if (this.contattoForm().valid()) {
      this.invioInCorso.set(true);

      // Recuperiamo i dati correnti dal segnale del modello
      const datiDaInviare = this.contattoModel();
      console.log('Invio dati allo studio:', datiDaInviare);

      window.location.href = `mailto:marco.melella@gmail.com?subject=${datiDaInviare.oggetto}&body=${datiDaInviare.messaggio}&mailto=${datiDaInviare.email}`;
      
      /*emailjs
        .send(
          'IL_TUO_SERVICE_ID',
          'IL_TUO_TEMPLATE_ID',
          {
            from_name: this.contattoModel().nome,
            from_email: this.contattoModel().email,
            message: this.contattoModel().messaggio,
          },
          'LA_TUA_PUBLIC_KEY',
        )
        .then(() => {
          alert('Mail inviata con successo!');
          this.invioInCorso.set(false);
        });*/
    } else {
      // Se il form non è valido, possiamo loggare gli errori
      console.warn('Il form contiene errori:', this.contattoForm().errors());
    }
  }
}
