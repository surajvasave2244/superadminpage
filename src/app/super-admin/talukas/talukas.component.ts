import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-talukas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './talukas.component.html',
  styleUrls: ['./talukas.component.css']
})
export class TalukasComponent {
  searchTerm: string = '';

  talukas = [
    { name: 'Haveli', code: 'HV01', district: 'Pune', totalSchools: 45 },
    { name: 'Mulshi', code: 'ML02', district: 'Pune', totalSchools: 30 },
    { name: 'Andheri', code: 'AD03', district: 'Mumbai', totalSchools: 60 },
    { name: 'Niphad', code: 'NP04', district: 'Nashik', totalSchools: 50 },
  ];

  filteredTalukas() {
    return this.talukas.filter(t =>
      t.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      t.district.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addTaluka() {
    alert('Add Taluka form will open here.');
  }

  editTaluka(taluka: any) {
    alert(`Edit Taluka: ${taluka.name}`);
  }

  deleteTaluka(taluka: any) {
    if (confirm(`Are you sure to delete ${taluka.name}?`)) {
      this.talukas = this.talukas.filter(t => t !== taluka);
    }
  }
}
