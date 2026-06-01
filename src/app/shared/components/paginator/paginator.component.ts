import { Component, Input, Output, EventEmitter, OnChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paginator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.css']
})
export class PaginatorComponent implements OnChanges {
  @Input() total = 0;
  @Input() pageSize = 10;
  @Output() pageChange = new EventEmitter<number>();

  currentPage = signal(1);

  get totalPages() { return Math.ceil(this.total / this.pageSize); }
  get start() { return (this.currentPage() - 1) * this.pageSize + 1; }
  get end() { return Math.min(this.currentPage() * this.pageSize, this.total); }

  get pages(): number[] {
    const total = this.totalPages;
    const cur = this.currentPage();
    const pages: number[] = [];
    for (let i = Math.max(1, cur - 1); i <= Math.min(total, cur + 1); i++) {
      pages.push(i);
    }
    return pages;
  }

  ngOnChanges() { this.currentPage.set(1); }

  goTo(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage.set(page);
    this.pageChange.emit(page);
  }
}
