import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';
import { ToastContainer } from '../../core/ui/toast/toast-container/toast-container';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Sidebar, Topbar, ToastContainer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout { }
