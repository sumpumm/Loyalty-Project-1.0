import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

interface LoyaltyCard {
  id: number;
  business: string;
  type: 'stamps' | 'points';
  balance: number;
  goal: number;
  color: string;
}


@Component({
  imports: [],
  selector: 'app-user-dashboard',
  styleUrl: './user-dashboard.css',
  templateUrl: './user-dashboard.html',
})
export class UserDashboard {
  firstName = 'Alex'; // TODO: use the logged-in user's name

  // TODO: replace with data from your Express API
  cards: LoyaltyCard[] = [
    { id: 1, business: 'Corner Coffee', type: 'stamps', balance: 7, goal: 10, color: '#c2410c' },
    { id: 2, business: 'Page Turner Books', type: 'points', balance: 240, goal: 500, color: '#0f766e' },
    { id: 3, business: 'Fresh Basket', type: 'stamps', balance: 10, goal: 10, color: '#1d4ed8' },
    { id: 4, business: 'Glow Salon', type: 'points', balance: 90, goal: 300, color: '#7e22ce' },
  ];

  search = signal('');

  constructor(private router: Router) {}

  get filteredCards(): LoyaltyCard[] {
    const term = this.search().trim().toLowerCase();
    return this.cards.filter((c) => c.business.toLowerCase().includes(term));
  }

  get readyRewards(): number {
    return this.cards.filter((c) => c.balance >= c.goal).length;
  }

  progress(card: LoyaltyCard): number {
    return Math.min(100, Math.round((card.balance / card.goal) * 100));
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  logout(): void {
    // TODO: clear the saved login token here
    this.router.navigate(['/login']);
  }
}