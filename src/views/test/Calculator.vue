<!--
  Author      : Ranggi Rahman
  Email       : ranggirahman@gmail.com
  Description : Calculator
  Note        : Responsive result number, Percent text make it beauty, Decimal Bug
 -->

<template>
  <div class="container text-center mt-4">
    <div class="row">
      <div class="col-12 col-lg-3">
        <div class="card">
          <div class="card-header d-flex justify-content-between py-1">
            <div>
              <!-- if edit enable change html element input <-> text -->
              <input class="form-control form-control-sm bg-transparent" placeholder="Title Name" v-model="title" v-if="statusEdit">
              <div class="my-1" v-else>{{ title }}</div>
            </div>
            <div class="my-auto cur-pointer cur-noselect text-muted opacity-50" @click="toogleEdit">
              <!-- if edit enable change icon -->
              <span class="material-icons" v-if="statusEdit">save</span>
              <span class="material-icons" v-else>settings</span>
            </div>
          </div>
          <div class="card-body text-end">

            <div class="mb-2 text-muted" v-if="valNumber1 != null || valNumber2 != null || valOperation != null">{{ valNumber1 }} <span class="text-muted opacity-50">{{ valOperation }}</span> {{ valNumber2 }} <span class="text-muted opacity-50" v-if="valNumber2 != null && valResult != null">=</span></div>
            <div class="mb-2 text-muted" v-else>...</div>

            <div class="h1 mb-0" v-if="valNumber != null">{{ valNumber }}<span class="text-muted opacity-50" v-if="statusPercent == true">%{{ valDecimal }}</span><span v-if="statusDecimal == true">.{{ valDecimal }}</span></div>
            <div class="h1 mb-0" v-else>{{ tempNumber }}</div>

          </div>
          <div class="card-footer cur-noselect">
            <div class="row mb-2">
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-secondary w-100" id="clr" @click="clear" v-bind:class="{ 'disabled': statusClear }">C</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-secondary w-100" id="pm" @click="setNegative()">+/-</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-secondary w-100" id="prc" @click="percent()">%</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-warning w-100" id="div" @click="operation(':')">:</button>
              </div>
            </div>
            <div class="row mb-2">
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num7" @click="input(7)">7</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num8" @click="input(8)">8</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num9" @click="input(9)">9</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-warning w-100" id="mul" @click="operation('x')">x</button>
              </div>
            </div>
            <div class="row mb-2">
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num4" @click="input(4)">4</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num5" @click="input(5)">5</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num6" @click="input(6)">6</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-warning w-100" id="min" @click="operation('-')">-</button>
              </div>
            </div>
            <div class="row mb-2">
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num1" @click="input(1)">1</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num2" @click="input(2)">2</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num3" @click="input(3)">3</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-warning w-100" id="add" @click="operation('+')">+</button>
              </div>
            </div>
            <div class="row">
              <div class="col-6 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="num0" @click="input(0)">0</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-primary w-100" id="dec" @click="setDecimal()">.</button>
              </div>
              <div class="col-3 px-1 py-0">
                <button class="btn btn-lg btn-warning w-100" id="equ" @click="execute(this.valOperation)">=</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data (){
      return {
        // title editor val
        title: 'Calculator',
        statusEdit: false,
        
        // clear button (true: disable, false: enable)
        statusClear: true,

        // execute method was call status 
        statusExecute: false,

        // number negative status (true: - / false: +)
        statusNegative: false,

        // 
        statusPercent: false,
        
        // number status (true: fill valNumber1/ fill false: valNumber2)
        statusNumber: false,

        // decimal status
        statusDecimal: false,
        // temp decimal number
        tempDecimal: null,
        // value decimal number
        valDecimal: null,
        // multiplier decimal number
        multiplierDecimal: 0.1,

        // temp number
        tempNumber: 0,
        // value input number
        valNumber: null,
        // store number
        valNumber1: null,
        valNumber2: null,
        
        // previous operation input
        prevOperation: null,
        // last operation input
        valOperation: null,
        
        // result number
        valResult: null,
      }
    },

    methods :{
      // title editor 
      toogleEdit() {
        this.statusEdit = !this.statusEdit;
        if(this.title == ''){
          this.statusEdit = true;
        }
      },

      // calculator operation
      setNegative() {
          // negative toogle (-/+)
          this.statusNegative = !this.statusNegative;
          this.valNumber = this.valNumber * -1;
          if(this.statusNumber == false && this.valNumber1 != null){
            this.valNumber1 = this.valNumber;
          }else if(this.statusNumber == true && this.valNumber2 != null){
            this.valNumber2 = this.valNumber;
          }
      },

      percent() {
        // percent logic (need to fix result not same)
        if(this.statusNumber == false){
          this.valNumber1 = this.valNumber / 100;
          this.statusNumber = true;
        }else if(this.statusNumber == true){
          this.valNumber2 = this.valNumber / 100;
        }
        
        this.statusPercent = true;
      },

      setDecimal() {
        this.statusDecimal = true;

        this.debug();
      },

      clear() {
        // all clear
        if(this.valNumber == null && this.tempNumber == 0 && this.valOperation == null){
          // clear negative val
          this.statusNegative = false,
          this.statusNumber = false;

          // clear decimal val
          this.statusDecimal = false;
          this.valDecimal = null;
          this.multiplierDecimal = 0.1;

          // clear stored number
          this.tempNumber = 0;
          this.valNumber = null;
          this.valNumber1 = null;
          this.valNumber2 = null;

          // clear opertaion input
          this.prevOperation = null;
          this.valOperation = null;

          this.valResult = null;

          // set clear state disable (prevention)
          this.statusClear = true;
        }

        // clear 1 by 1
        if(this.valNumber1 != null && this.valNumber2 == null && this.valOperation != null) {
          // clear operation
          this.valOperation = null;
          this.statusNumber = false;
        }else if(this.statusNumber == false){
          // clear valNumber1
          this.valNumber1 = null;
        }else if(this.statusNumber == true) {
          // clear valNumber2 & result (cause maybe result filled)
          this.valNumber2 = null;
          this.valResult = null;
        }
        
        this.tempNumber = 0;
        this.valNumber = null;

        this.debug();
      },

      input(num) {
        // change clear state
        this.statusClear = false;
        // clear result when input new number
        this.valResult = null;

        this.statusPercent = false;


        // decimal number logic (bug can type 0.01)
        if(this.statusDecimal == true){
          // decimal digit number switch (ex: 1,...  1,2->4->5  =  1,245)
          if(this.valDecimal != null){
            this.valDecimal = this.valDecimal * 10;
          }
          this.valDecimal = this.valDecimal + num;

          // handle floating number (ex: 0.3 input -> 0.300..4 dump -> toFixed 0.3) (bug)
          // this.tempDecimal = Number((this.valDecimal * this.multiplierDecimal).toFixed(2));
          this.tempDecimal = this.valDecimal * this.multiplierDecimal;

          // number switch (ex: ... x ...  1 x ->2 =  1x2)
          if(this.statusNumber == false){
            this.valNumber1 = this.valNumber + this.tempDecimal;
          }else if( this.statusNumber == true ){
            this.valNumber2 = this.valNumber + this.tempDecimal;
          }

          // increase level 
          this.multiplierDecimal = this.multiplierDecimal * 0.1;
          
        }else if(this.statusDecimal == false){
          // digit number switch (ex: 1...  1->2->4->5  =  1245)
          if(this.valNumber != null){
            this.valNumber = this.valNumber * 10;
          }
          this.valNumber = this.valNumber + num;

          // number switch (ex: ... x ...  1 x ->2 =  1x2)
          if(this.statusNumber == false){
            this.valNumber1 = this.valNumber;
          }else if(this.statusNumber == true){
            this.valNumber2 = this.valNumber;
          }
        }

        this.debug();

      },

      execute(op) {
        // dont execute when one of valNumber null
        if(this.valNumber1 != null && this.valNumber2 != null){
          // clear decimal val (maybe dump in some case)
          this.statusDecimal = false;
          this.valDecimal= null,
          this.multiplierDecimal = 0.1;

          // main calculator logic
          if(op == '+'){
            this.valResult = this.valNumber1 + this.valNumber2;
          }else if(op == '-'){
            this.valResult = this.valNumber1 - this.valNumber2;
          }else if(op == 'x'){
            this.valResult = this.valNumber1 * this.valNumber2;
          }else if(op == ':'){
            this.valResult = this.valNumber1 / this.valNumber2;
          }
          
          this.valNumber = Number((this.valResult).toFixed(2));

          // loop logic (ex: 5+5=10, exe(=) -> 10+5=15 ....)
          if(this.statusExecute == true){
            this.valNumber1 = this.valNumber;
            this.statusExecute = false;
            this.execute(op);
          }

          // set status execute is last command (to do loop logic above)
          this.statusExecute = true;
          // remove percent when do next command
          this.statusPercent = false;

          this.debug();
        }
      },

      // operation processing (filter input before execute)
      operation(op) {
        // save stored operation to prevOperation, trow op to valOperation (last input)
        this.prevOperation = this.valOperation;
        this.valOperation = op;
        this.valNumber = null;

        // after op switch to valNumber2
        this.statusNumber = true;
        
        // auto execute when operation input twice (ex: 5+5, hit(+) and number, 5+5 -> 10+number) [issue on decimal]
        if((this.valNumber1 != null && this.valNumber2 !=null)){
          this.execute(this.prevOperation);
          this.valNumber1 = this.valNumber;
          this.valNumber2 = null;
          this.statusNumber = true;
          this.tempNumber = this.valNumber;
          this.valNumber = null;
        }

        this.statusDecimal = false;
        this.valDecimal= null;
        this.multiplierDecimal = 0.1;

        this.statusExecute = false;
      },

      debug(){
        // debug for development use
        console.log(this.valNumber1, this.valOperation, this.valNumber2, '=', this.valNumber, '/', this.valResult, '| statusNumber:',this.statusNumber, '| decimal:',this.statusDecimal,':', this.valDecimal);
      },
    },
    mounted (){
      // keylistener
      window.onkeydown = function (e) {
        var code = e.keyCode ? e.keyCode : e.which;
        
        // number
        if(code == 48 || code == 96){ // 0 or numpad 0 pressed
          document.getElementById("num0").click();
        }else if(code == 49 || code == 97){ // 1
          document.getElementById("num1").click();
        }else if(code == 50 || code == 98){ // 2
          document.getElementById("num2").click();
        }else if(code == 51 || code == 99){ // 3
          document.getElementById("num3").click();
        }else if(code == 52 || code == 100){ // 4
          document.getElementById("num4").click();
        }else if(code == 53 || code == 101){ // 5
          document.getElementById("num5").click();
        }else if(code == 54 || code == 102){ // 6
          document.getElementById("num6").click();
        }else if(code == 55 || code == 103){ // 7
          document.getElementById("num7").click();
        }else if(code == 56 || code == 104){ // 8
          document.getElementById("num8").click();
        }else if(code == 57 || code == 105){ // 9
          document.getElementById("num9").click();
        }

        // operation
        if(code == 189 || code == 109){ // - or numpad -
          document.getElementById("min").click();
        }else if((code == 187 && e.shiftKey) || code == 107){ // combination shift, + or numpad +
          document.getElementById("add").click();
        }else if(code == 191 || code == 111){ // / or numpad /
          document.getElementById("div").click();
        }else if((code == 56 && e.shiftKey) || code == 106){ // numpad *
          document.getElementById("mul").click();
        }else if(code == 187 || code == 13){ // = or numpad enter
          document.getElementById("equ").click();
        }else if(code == 190 || code == 110){ // . or numpad .
          document.getElementById("dec").click();
        }else if(code == 8 || code == 46){ // backspace or del 
          document.getElementById("clr").click();
        }else if(code == 53 && e.shiftKey){ // %
          document.getElementById("prc").click();
        }
        // +/-
      }
    }
  }
  
</script>