import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-districts',
  standalone: true,
  imports: [CommonModule, FormsModule, DecimalPipe], // ✅ Add these
  templateUrl: './districts.component.html',
  styleUrls: ['./districts.component.css']
})
export class DistrictsComponent {
  searchTerm: string = '';

  districts = [
    { name: 'Pune', code: 'PN01', totalSchools: 120 },
    { name: 'Mumbai', code: 'MB02', totalSchools: 250 },
    { name: 'Nashik', code: 'NS03', totalSchools: 180 },
    { name: 'Nagpur', code: 'NG04', totalSchools: 140 }
  ];

  filteredDistricts() {
    return this.districts.filter(d =>
      d.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addDistrict() {
    alert('Add District form will open here.');
  }

  editDistrict(district: any) {
    alert(`Edit District: ${district.name}`);
  }

  deleteDistrict(district: any) {
    if (confirm(`Are you sure to delete ${district.name}?`)) {
      this.districts = this.districts.filter(d => d !== district);
    }
  }
}
