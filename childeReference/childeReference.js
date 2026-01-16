import { LightningElement, api } from 'lwc';

export default class ChildeReference extends LightningElement {

    @api firstName = 'Madhav';
    @api lastName = 'Gokul';


    @api showValue(){
        alert(this.firstName+' '+ this.lastName);
        console.log(this.firstName+' '+ this.lastName);
    }

    @api message;
}