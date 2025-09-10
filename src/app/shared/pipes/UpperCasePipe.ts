import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'upperCasePipe', // tên để gọi ra pipe mà mình sử dụng
  standalone: true,
})
export class UpperCasePipe implements PipeTransform {
  transform(value: string) {
    return value.toUpperCase();
  }
}
