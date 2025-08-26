import { Component, OnInit } from '@angular/core';
import data from "../../assets/data.json";
 import { CommonModule, NgClass, NgIf, NgFor , NgTemplateOutlet } from '@angular/common';


interface Row {
  id: string;
  text1: string;
  text2: string;
  children: Row[];
}

@Component({
  selector: 'app-table',
  imports: [NgTemplateOutlet, NgFor, NgIf, NgClass, CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table implements OnInit {

  rows: Row[] = [];
  expanded: Set<string> = new Set(); 
  selected: Set<string> = new Set();

    ngOnInit(): void {
        this.rows = (data as any).rows;
    }
    toggleExpand(id: string) {
    this.expanded.has(id) ? this.expanded.delete(id) : this.expanded.add(id);
  }

  isExpanded(id: string): boolean {
    return this.expanded.has(id);
  }

  toggleSelect(id: string) {
    this.selected.has(id) ? this.selected.delete(id) : this.selected.add(id);
  }

  isSelected(id: string): boolean {
    return this.selected.has(id);
  }
}
