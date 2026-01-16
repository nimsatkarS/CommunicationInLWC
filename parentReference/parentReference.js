import { LightningElement,api } from 'lwc';

export default class ParentReference extends LightningElement {

   //LWC QuerySelector 
   /* getValue(){
   //the template call the html file & i am find using the queryselector & search perticular tag ,it's returna Object 
   let child = this.template.querySelector('c-childe-reference');
    console.log('First Name:'+child.firstName);
    console.log('Last Name:'+child.lastName);

    child.showValue();

    child.firstName = 'Cloud';
    child.lastName = 'Intellect';

   let img = this.template.querySelector('img');
   mg.src = 'https://www.synchroserve.com/lms/uploads/thumbnails/course_thumbnails/course_thumbnail_default_48.jpg'; 

   //the queryselectorall used to call multiple html tag in a single call & it's return a Array of Object 
   let child = this.template.querySelectorAll('c-childe-reference');
   child.forEach(child =>{
    console.log('First Name:'+child.firstName);
    console.log('Last Name:'+child.lastName);
    child.showValue();
   });
   }*/

   //LWC Ref 

   getValue(){
     /* let child = this.refs.cmp1;
      console.log('First Name:'+child.firstName);
      console.log('Last Name:'+child.lastName);
      child.showValue();

      child.firstName = 'firstname';
      child.lastName = 'lastname'; */

      for(let key in this.refs){
         let child = this.refs[key];
         console.log('First Name:'+child.firstName);
         console.log('Last Name:'+child.lastName);
         child.showValue();
      }
   }

   parentMessage = 'Hello Child parent side rendering';


}