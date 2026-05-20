see why we use nextjs framework 
 
 -> if we are creating any backend heavey application by writing sepearete backend code they usually runs coninuosly in the background if started

 -> whereas Nextjs is (Edge time framework) which runs only when it demands or make request by client 

 -> so , hence db connection is also choked every instance it make request 
 
 -> to prevent this we check db connection in nextjs that it is connected or not if conneccted move ahead if not make connection with db to prevent choking of conituos db request 