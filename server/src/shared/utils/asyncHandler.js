// // async and controller hota hai
// export const asyncHandler = (handler) =>{
//   return (req, res, next)=>{
//     handler(req, res, next).catch(err =>  {
//         next(err);
//       })
//   }
// }


export const asyncHandler = (handler) => {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
};