There is a lot going on here i am to lazy to type all the 
in short we use sql run an algorithm instead of JS becauss JS is super-slow
and those alorithms are stored as procedures (not inside a transaction) 
we schedule a pipeline in our backed server to call it at 2@m everynight.

and we can also call that using GET/runPipeline endpoint to get a instant match-making
BUT: this is for test purpose only and will be removed on build version 