import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
  
  // const today = dayjs();
  // const deliveryDate = today.add(3, 'days');
  // console.log(deliveryDate.format('dddd, MMMM DD'));

export const deliveryOptions = [
    {
        id: "1",
        deliveryDays: 7,
        priceCents: 0
    },
    {
        id: "2",
        deliveryDays: 3,
        priceCents: 499        
    },
    {
        id: "3",
        deliveryDays: 1,
        priceCents: 999
    }
];

export function  getDeliveryOption(deliveryOptionId){
    return deliveryOptions.find(deliveryOption =>{
        return deliveryOption.id === deliveryOptionId;
    });
  }

 export function calculateDeliveryDate(deliveryOption){
    const today = dayjs();
    let workingDays = 0;
    let daysAdded = 0;
    while(deliveryOption.deliveryDays > workingDays){
        daysAdded++;
        const day = today.add(daysAdded, 'days');
        const dateDay = day.format('dddd');
        if(dateDay !== 'Sunday' && dateDay !== 'Saturday'){
            workingDays++;
        }
    }
    const deliveryDate = today.add(daysAdded, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');

    return dateString;
}

export function validDeliveryOption(deliveryOptionId){
    let found = false;

    deliveryOptions.forEach((option)=>{
        if(deliveryOptionId === option.id)
            found = true;
    });

    return found;
}