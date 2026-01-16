import { LightningElement, api} from 'lwc';

export default class ChildComponent extends LightningElement {

    @api name;
    @api message = 'Hello from Child Component';
    
    @api firstName;
    handleFirstName(event){
        this.fName = event.target.value;
        let firstName = new CustomEvent('firstnameevent', {detail:this.fName});
        this.dispatchEvent(firstName);
    }
    
    @api email; 
    handleEmailEvent(event){
        this.uemail = event.target.value;
        let emailEvent = new CustomEvent('emailevent', {detail:this.uemail});
        this.dispatchEvent(emailEvent); 
    }

    @api phone;
    handlePhoneEvent(event){
        this.phone = event.target.value;
        this.dispatchEvent(new CustomEvent('phoneevent', {detail: this.phone}));
    }

    
    // LIFECYCLE HOOK PARENT TO CHILD PRACTICE 
    constructor(){
        super();
        console.log('Child - Constructor');
    }

    connectedCallback(){
         let obj= {};
        console.log(obj.name);
        console.log('Child - connectedCallback');
    }

    renderedCallback(){
        console.log('Child - renderedCallback');
    }

    disconnectedCallback(){
        console.log('Child - disconnectedCallback');
    }

    // errorCallback(error, stack){
    //     console.log('Error in Child:'+error);
    //     console.log('Error located in Child:'+stack);
    // }

   
}