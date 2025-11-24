import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToggleService } from '../../services/toggle.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isToggled = false;
  private toggleSubscription!: Subscription;

  constructor(private toggleService: ToggleService) {}

  ngOnInit(): void {
    this.toggleSubscription = this.toggleService.toggle$.subscribe(value => {
      this.isToggled = value;
    });
  }

  ngOnDestroy(): void {
    if (this.toggleSubscription) {
      this.toggleSubscription.unsubscribe();
    }
  }
}
