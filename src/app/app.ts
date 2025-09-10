import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderLayout } from './shared/header-layout/header-layout';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from './shared/pipes/Currency-pipe';
import { UpperCasePipe } from './shared/pipes/UpperCasePipe';
//template = phần HTML mà component render ra giao diện.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderLayout, FormsModule, CurrencyPipe, UpperCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('app');

  bindingMessage = '';

  // dùng  ngModel không cần tạo thêm hàm bắt sự kiện input này nữa
  // handleInput(e: Event) {
  //   const value = (event?.target as HTMLInputElement).value;
  //   this.bindingMessage = value;
  // }
  // text
  // obj = {
  //   name: 'huy',
  //   age: 123,
  // };
  // // proppertiyq
  // isDisable = 'qưeqwe';

  // //att
  // contentImage = 'hello';

  /*
  Khi dùng biến thường

Angular chỉ update UI khi chạy change detection.

Bình thường (click, setTimeout, HTTP request trong Angular zone) thì Angular bắt được → UI vẫn update.

Nhưng có ngoại lệ:

Code chạy ngoài Angular zone (ví dụ: ngZone.runOutsideAngular, WebSocket lib ngoài, third-party API).

Tối ưu hiệu năng: Một số dev chủ động tắt change detection cho component để giảm lag.
👉 Lúc đó biến đổi nhưng UI không render lại nếu mình không gọi thủ công ChangeDetectorRef.detectChanges().
*/

  /*
  Text → Nội dung giữa 2 thẻ.

Property → Giá trị trong DOM object (có thể thay đổi động, Angular binding vào đây).

Attribute → Giá trị khai báo trong HTML ban đầu, mang tính tĩnh.
  */

  /*
  Khi dùng [(ngModel)] trong Angular thì bạn không cần phải tự viết hàm bắt sự kiện (input) nữa, vì ngModel đã tự động lo phần binding dữ liệu 2 chiều cho bạn.

*/
}
