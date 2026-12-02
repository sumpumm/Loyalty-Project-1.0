import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type Audience = 'customer' | 'business';

@Component({
  imports: [RouterLink],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
   readonly brand = 'Stackd'; // placeholder name
  readonly year = new Date().getFullYear();
  readonly audience = signal<Audience>('customer');

  readonly cards = [
    { shop: 'Corner Coffee', note: '7 of 10 stamps', color: '#e4572e' },
    { shop: 'Page Turner Books', note: '240 points', color: '#17806d' },
    { shop: 'Fresh Basket', note: 'Member card', color: '#f2b134' },
  ];

  readonly steps: Record<Audience, { title: string; text: string }[]> = {
    customer: [
      { title: 'Create your account', text: 'Sign up as a customer.' },
      { title: 'Add your cards', text: 'Save each loyalty card to your wallet.' },
      { title: 'Show your phone', text: 'Open the card at the counter instead of digging for plastic.' },
    ],
    business: [
      { title: 'Register your business', text: 'Create a business account with your shop details.' },
      { title: 'Set up your card', text: 'Choose your name, colours and reward rule.' },
      { title: 'Reward regulars', text: 'Customers carry your card on their phone.' },
    ],
  };

  readonly features = [
    { title: 'All cards in one place', text: 'No more thick wallets or forgotten cards.' },
    { title: 'Quick at checkout', text: 'Find the right card and show its code.' },
    { title: 'Nothing to lose', text: 'Your cards stay with your account, even if the plastic goes missing.' },
    { title: 'Less printing', text: 'Businesses can offer loyalty without ordering stacks of cards.' },
  ];
}
