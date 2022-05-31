import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent{
  title = 'sphku';

  login_formGroup;
  correct_username = "sphku";
  correct_password = "pw";

  current_page!: string;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private titleService: Title
  ) {
    // this.titleService.setTitle("SPHKU");

    this.login_formGroup = this.formBuilder.group({
      username: "",
      password: ""
    });
    this.current_page = "";
  }

  logged_in = true;
  incorrect = false;


  login(formData: any) {
    var username = formData["username"];
    var password = formData["password"];
    if (username == this.correct_username.toString() && password == this.correct_password.toString()) {
      this.incorrect = false;
      this.logged_in = true;
    } else {
      this.incorrect = true;
    }
  }

  logout() {
    this.login_formGroup.reset();
    this.logged_in = false;
  }

  navigate(page: string): void {
    this.current_page = page;
  }

}
