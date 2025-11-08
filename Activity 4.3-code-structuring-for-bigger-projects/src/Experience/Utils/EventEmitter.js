export default class EventEmitter
{
    constructor()
    {
        this.callbacks = {}
    }


    on(_names, callback)
    {
        if(typeof _names === 'undefined' || _names === '') return this
        if(typeof callback === 'undefined') return this

        const names = this.resolveNames(_names)
        names.forEach((n) =>
        {
            const name = this.resolveName(n)
            if(!(this.callbacks[name.namespace] instanceof Object))
            {
                this.callbacks[name.namespace] = {}
            }
            if(!(this.callbacks[name.namespace][name.value] instanceof Array))
            {
                this.callbacks[name.namespace][name.value] = []
            }
            this.callbacks[name.namespace][name.value].push(callback)
        })

        return this
    }

    /**
     * Unregister callbacks for given name(s).
     */
    off(_names)
    {
        if(typeof _names === 'undefined' || _names === '') return this

        const names = this.resolveNames(_names)
        names.forEach((n) =>
        {
            const name = this.resolveName(n)

            
            if(name.namespace !== 'base' && name.value === '')
            {
                delete this.callbacks[name.namespace]
                return
            }


            if(name.namespace === 'base')
            {
                for(const namespace in this.callbacks)
                {
                    if(this.callbacks[namespace] instanceof Object && this.callbacks[namespace][name.value] instanceof Array)
                    {
                        delete this.callbacks[namespace][name.value]
                        if(Object.keys(this.callbacks[namespace]).length === 0)
                        {
                            delete this.callbacks[namespace]
                        }
                    }
                }
            }
            else if(this.callbacks[name.namespace] instanceof Object && this.callbacks[name.namespace][name.value] instanceof Array)
            {
                delete this.callbacks[name.namespace][name.value]
                if(Object.keys(this.callbacks[name.namespace]).length === 0)
                {
                    delete this.callbacks[name.namespace]
                }
            }
        })

        return this
    }

    /**
     * Trigger event.
     */
    trigger(_name, _args)
    {
        if(typeof _name === 'undefined' || _name === '') return false

        const args = !(_args instanceof Array) ? [] : _args
        const names = this.resolveNames(_name)
        const name = this.resolveName(names[0])
        let finalResult = undefined
        let result = undefined

        
        if(name.namespace === 'base')
        {
            for(const namespace in this.callbacks)
            {
                if(this.callbacks[namespace] instanceof Object && this.callbacks[namespace][name.value] instanceof Array)
                {
                    this.callbacks[namespace][name.value].forEach((callback) =>
                    {
                        result = callback.apply(this, args)
                        if(typeof finalResult === 'undefined') finalResult = result
                    })
                }
            }
        }
        else if(this.callbacks[name.namespace] instanceof Object && this.callbacks[name.namespace][name.value] instanceof Array)
        {
            this.callbacks[name.namespace][name.value].forEach((callback) =>
            {
                result = callback.apply(this, args)
                if(typeof finalResult === 'undefined') finalResult = result
            })
        }

        return finalResult
    }

    resolveNames(_names)
    {
        let names = _names
        names = names.replace(/[^a-zA-Z0-9 ,.\/]/g, '')
        names = names.replace(/[,/]+/g, ' ')
        names = names.split(' ')
        return names
    }

    resolveName(name)
    {
        const newName = {}
        const parts = name.split('.')
        newName.original = name
        newName.value = parts[0]
        newName.namespace = 'base'
        if(parts.length > 1 && parts[1] !== '') newName.namespace = parts[1]
        return newName
    }
}
