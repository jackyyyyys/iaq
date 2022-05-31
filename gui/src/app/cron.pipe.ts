import { Pipe, PipeTransform } from "@angular/core";
import cronstrue from 'cronstrue';

@Pipe({name: 'cron_to_verbal'})

export class CronToVerbalPipe implements PipeTransform {
  transform(cron_expression: string, ...args: any[]) {
    if (cron_expression)
    {
      return cronstrue.toString(cron_expression, {use24HourTimeFormat: true, verbose: true});
    }
    else
    {
      return "";
    }
  }
}
