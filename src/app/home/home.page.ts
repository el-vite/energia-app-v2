import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonicModule, 
  IonMenu, 
  IonRange, 
  IonIcon, 
  IonContent, 
  IonHeader, 
  IonToolbar, 
  IonButtons, 
  IonButton, 
  IonTitle,
  IonList,
  IonItem,
  IonLabel 
} from '@ionic/angular';
import { RadioService } from '../services/radio';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { 
  menu, 
  logoInstagram, 
  logoFacebook, 
  globeOutline, 
  play, 
  pause, 
  volumeMute, 
  volumeLow, 
  volumeHigh 
} from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    IonicModule,
    HttpClientModule
  ]
})
export class HomePage implements OnInit, OnDestroy {

@ViewChild('menu', { static: true }) menu!: IonMenu;


  
  currentSong = '';
  currentCover = '';
  private intervalId: any;
  volume = 0.8;


  constructor(
    public radio: RadioService,
    private http: HttpClient,
  ) {
    addIcons({ 
      menu, 
      'logo-instagram': logoInstagram, 
      'logo-facebook': logoFacebook, 
      'globe-outline': globeOutline, 
      play, 
      pause, 
      'volume-mute': volumeMute, 
      'volume-low': volumeLow, 
      'volume-high': volumeHigh 
    });
  
  }
 

  ngOnInit() {
    this.loadStreamInfo();
    this.intervalId = setInterval(() => this.loadStreamInfo(), 8000);

    this.toggle();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  openMenu() {
  this.menu.open();
}




onVolumeChange(event: any) {
  this.volume = event.detail.value;
  this.radio.setVolume(this.volume); // o como lo manejes internamente
}

setVolume(value: number) {
  this.volume = value;
  this.radio.setVolume(this.volume);
}



  toggle() {
    this.radio.isPlaying ? this.radio.pause() : this.radio.play();
  }

  loadStreamInfo() {
    this.http
      .get<any>('https://servers58.com:2199/rpc/energiafm/streaminfo.get')
      .subscribe(res => {
        const info = res?.data?.[0];
        this.currentSong = info?.song || '';
        this.currentCover = info?.track.imageurl || '';


      });
      
  }

  onImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'assets/default-album.jpg';
}



}


